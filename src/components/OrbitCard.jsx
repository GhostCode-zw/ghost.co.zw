import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

// Tech stack with neural network inspired connections
const TECH_STACK = {
  frontend: [
    { name: "HTML", icon: "📄", color: "#e34c26", level: 98, x: 100, y: 150 },
    { name: "CSS", icon: "🎨", color: "#264de4", level: 95, x: 200, y: 100 },
    { name: "React", icon: "⚛️", color: "#61dafb", level: 92, x: 300, y: 150 },
  ],
  backend: [
    { name: "Python", icon: "🐍", color: "#3776ab", level: 90, x: 450, y: 200 },
    { name: "Django", icon: "🎯", color: "#092e20", level: 88, x: 550, y: 150 },
  ],
  database: [
    { name: "MySQL", icon: "🗄️", color: "#00758f", level: 85, x: 400, y: 350 },
  ],
};

// Neural connections between related technologies
const CONNECTIONS = [
  { from: "HTML", to: "CSS", strength: 0.9 },
  { from: "CSS", to: "React", strength: 0.85 },
  { from: "HTML", to: "React", strength: 0.7 },
  { from: "React", to: "Python", strength: 0.8 },
  { from: "Python", to: "Django", strength: 0.95 },
  { from: "Django", to: "MySQL", strength: 0.9 },
  { from: "React", to: "MySQL", strength: 0.6 },
  { from: "Python", to: "MySQL", strength: 0.75 },
];

const CONTAINER_WIDTH = 700;
const CONTAINER_HEIGHT = 500;

export default function NeuralTechWeb() {
  const [selectedTech, setSelectedTech] = useState(null);
  const [hoveredTech, setHoveredTech] = useState(null);
  const [activeConnections, setActiveConnections] = useState([]);
  const [pulseNodes, setPulseNodes] = useState([]);

  // Create flattened tech array for easier access
  const allTech = [
    ...TECH_STACK.frontend,
    ...TECH_STACK.backend,
    ...TECH_STACK.database,
  ];

  // Simulate neural pulses traveling through connections
  useEffect(() => {
    const interval = setInterval(() => {
      const randomConnection = CONNECTIONS[Math.floor(Math.random() * CONNECTIONS.length)];
      const pulseId = `${randomConnection.from}-${randomConnection.to}-${Date.now()}`;
      
      setPulseNodes(prev => [...prev, { ...randomConnection, id: pulseId }]);
      
      setTimeout(() => {
        setPulseNodes(prev => prev.filter(p => p.id !== pulseId));
      }, 2000);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Highlight connections when hovering over a tech
  useEffect(() => {
    if (hoveredTech) {
      const related = CONNECTIONS.filter(
        conn => conn.from === hoveredTech || conn.to === hoveredTech
      );
      setActiveConnections(related);
    } else {
      setActiveConnections([]);
    }
  }, [hoveredTech]);

  // Get tech position by name
  const getTechPosition = (name) => {
    const tech = allTech.find(t => t.name === name);
    return tech ? { x: tech.x, y: tech.y } : { x: 0, y: 0 };
  };

  // Calculate connection path
  const getConnectionPath = (from, to) => {
    const fromPos = getTechPosition(from);
    const toPos = getTechPosition(to);
    
    // Create a curved path for more organic feel
    const midX = (fromPos.x + toPos.x) / 2;
    const midY = (fromPos.y + toPos.y) / 2 - 30;
    
    return `M ${fromPos.x} ${fromPos.y} Q ${midX} ${midY} ${toPos.x} ${toPos.y}`;
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-8">
      <div className="relative">
        {/* Main container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative rounded-3xl
                     bg-slate-900/40 backdrop-blur-2xl
                     border border-slate-700/50
                     shadow-[0_0_100px_rgba(99,102,241,0.3)]
                     overflow-hidden"
          style={{ width: CONTAINER_WIDTH, height: CONTAINER_HEIGHT }}
        >
          {/* Animated background grid */}
          <motion.div
            animate={{ 
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px"
            }}
          />

          {/* SVG for connections */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 1 }}
          >
            <defs>
              {/* Gradient for connections */}
              {CONNECTIONS.map((conn, i) => (
                <linearGradient key={`grad-${i}`} id={`gradient-${i}`}>
                  <stop offset="0%" stopColor={getTechPosition(conn.from).color || "#6366f1"} />
                  <stop offset="100%" stopColor={getTechPosition(conn.to).color || "#8b5cf6"} />
                </linearGradient>
              ))}
              
              {/* Glow filter */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Draw all connections */}
            {CONNECTIONS.map((conn, i) => {
              const isActive = activeConnections.some(
                ac => ac.from === conn.from && ac.to === conn.to
              );
              
              return (
                <motion.path
                  key={`conn-${i}`}
                  d={getConnectionPath(conn.from, conn.to)}
                  fill="none"
                  stroke={`url(#gradient-${i})`}
                  strokeWidth={isActive ? 3 : 1.5}
                  opacity={isActive ? 0.8 : 0.2}
                  strokeDasharray="5,5"
                  filter="url(#glow)"
                  initial={{ pathLength: 0 }}
                  animate={{ 
                    pathLength: 1,
                    opacity: isActive ? 0.8 : 0.2,
                    strokeWidth: isActive ? 3 : 1.5,
                  }}
                  transition={{ 
                    pathLength: { duration: 2, ease: "easeInOut" },
                    opacity: { duration: 0.3 },
                    strokeWidth: { duration: 0.3 },
                  }}
                />
              );
            })}

            {/* Animated pulses traveling through connections */}
            {pulseNodes.map((pulse) => (
              <motion.circle
                key={pulse.id}
                r="4"
                fill="#fff"
                filter="url(#glow)"
                initial={{
                  offsetDistance: "0%",
                  opacity: 0
                }}
                animate={{
                  offsetDistance: "100%",
                  opacity: [0, 1, 1, 0]
                }}
                transition={{
                  duration: 2,
                  ease: "easeInOut"
                }}
                style={{
                  offsetPath: `path('${getConnectionPath(pulse.from, pulse.to)}')`,
                }}
              >
                <animateMotion
                  dur="2s"
                  repeatCount="1"
                >
                  <mpath xlinkHref={`#path-${pulse.from}-${pulse.to}`} />
                </animateMotion>
              </motion.circle>
            ))}
          </svg>

          {/* Tech nodes */}
          <div className="relative w-full h-full" style={{ zIndex: 2 }}>
            {Object.entries(TECH_STACK).map(([category, techs]) => (
              <div key={category}>
                {techs.map((tech) => {
                  const isSelected = selectedTech?.name === tech.name;
                  const isHovered = hoveredTech === tech.name;
                  const isConnected = activeConnections.some(
                    conn => conn.from === tech.name || conn.to === tech.name
                  );

                  return (
                    <motion.div
                      key={tech.name}
                      className="absolute"
                      style={{
                        left: tech.x,
                        top: tech.y,
                        x: "-50%",
                        y: "-50%",
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ 
                        scale: 1, 
                        opacity: 1,
                      }}
                      transition={{ 
                        delay: 0.1 * allTech.indexOf(tech),
                        type: "spring",
                        stiffness: 200,
                      }}
                      onMouseEnter={() => setHoveredTech(tech.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                      onClick={() => setSelectedTech(isSelected ? null : tech)}
                      whileHover={{ scale: 1.15, zIndex: 100 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Node glow effect */}
                      <motion.div
                        className="absolute inset-0 rounded-full blur-xl"
                        style={{ backgroundColor: tech.color }}
                        animate={{
                          opacity: isHovered || isSelected ? 0.6 : 0.2,
                          scale: isHovered || isSelected ? 1.5 : 1,
                        }}
                      />

                      {/* Node body */}
                      <motion.div
                        className="relative w-20 h-20 rounded-full
                                   flex flex-col items-center justify-center
                                   cursor-pointer
                                   bg-slate-900/90 backdrop-blur-sm
                                   shadow-lg"
                        style={{
                          borderWidth: "3px",
                          borderStyle: "solid",
                          borderColor: tech.color,
                          boxShadow: isConnected || isSelected 
                            ? `0 0 30px ${tech.color}` 
                            : `0 0 10px ${tech.color}40`,
                        }}
                        animate={{
                          borderColor: isConnected || isSelected 
                            ? [tech.color, `${tech.color}aa`, tech.color]
                            : tech.color,
                        }}
                        transition={{
                          borderColor: { 
                            duration: 2, 
                            repeat: isConnected || isSelected ? Infinity : 0 
                          }
                        }}
                      >
                        <span className="text-2xl mb-1">{tech.icon}</span>
                        <span 
                          className="text-xs font-bold"
                          style={{ color: tech.color }}
                        >
                          {tech.name}
                        </span>
                      </motion.div>

                      {/* Skill level indicator */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ 
                          scale: isHovered || isSelected ? 1 : 0,
                          opacity: isHovered || isSelected ? 1 : 0,
                        }}
                        className="absolute -bottom-8 left-1/2 -translate-x-1/2
                                   px-2 py-1 rounded-full
                                   bg-slate-900/95 backdrop-blur-sm
                                   border text-xs font-semibold whitespace-nowrap"
                        style={{
                          borderColor: tech.color,
                          color: tech.color,
                        }}
                      >
                        {tech.level}% mastery
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Category labels */}
          <div className="absolute top-4 left-4 space-y-2 z-10">
            {Object.keys(TECH_STACK).map((category, i) => (
              <motion.div
                key={category}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="px-3 py-1 rounded-full
                           bg-slate-900/70 backdrop-blur-sm
                           border border-indigo-500/30
                           text-xs font-semibold text-indigo-400
                           uppercase tracking-wider"
              >
                {category}
              </motion.div>
            ))}
          </div>

          {/* Stats overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-4 right-4
                       px-4 py-3 rounded-xl
                       bg-slate-900/70 backdrop-blur-sm
                       border border-indigo-500/30
                       space-y-1"
          >
            <div className="text-2xl font-bold text-indigo-400">
              {allTech.length}
            </div>
            <div className="text-xs text-slate-400">
              Technologies
            </div>
            <div className="text-2xl font-bold text-purple-400 mt-2">
              {CONNECTIONS.length}
            </div>
            <div className="text-xs text-slate-400">
              Connections
            </div>
          </motion.div>
        </motion.div>

        {/* Detailed tech card */}
        <AnimatePresence>
          {selectedTech && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="absolute -bottom-40 left-1/2 -translate-x-1/2
                         w-96 p-6 rounded-2xl
                         bg-slate-900/95 backdrop-blur-xl
                         shadow-2xl"
              style={{
                borderWidth: "2px",
                borderStyle: "solid",
                borderColor: selectedTech.color,
                boxShadow: `0 0 40px ${selectedTech.color}40`,
              }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                  style={{
                    backgroundColor: `${selectedTech.color}20`,
                    border: `2px solid ${selectedTech.color}`,
                  }}
                >
                  {selectedTech.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {selectedTech.name}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {TECH_STACK.frontend.includes(selectedTech) && "Frontend Technology"}
                    {TECH_STACK.backend.includes(selectedTech) && "Backend Framework"}
                    {TECH_STACK.database.includes(selectedTech) && "Database System"}
                  </p>
                </div>
              </div>

              {/* Proficiency bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Proficiency Level</span>
                  <span className="font-bold" style={{ color: selectedTech.color }}>
                    {selectedTech.level}%
                  </span>
                </div>
                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedTech.level}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full relative"
                    style={{
                      backgroundColor: selectedTech.color,
                      boxShadow: `0 0 20px ${selectedTech.color}`,
                    }}
                  >
                    <motion.div
                      animate={{ x: [0, 100, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Connected technologies */}
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">
                  Connected With
                </div>
                <div className="flex flex-wrap gap-2">
                  {CONNECTIONS
                    .filter(conn => 
                      conn.from === selectedTech.name || conn.to === selectedTech.name
                    )
                    .map((conn, i) => {
                      const connectedTech = conn.from === selectedTech.name 
                        ? conn.to 
                        : conn.from;
                      const tech = allTech.find(t => t.name === connectedTech);
                      
                      return (
                        <motion.div
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.1 * i }}
                          className="px-3 py-1 rounded-full
                                     text-xs font-medium
                                     bg-slate-800/50
                                     border"
                          style={{
                            borderColor: `${tech?.color}40`,
                            color: tech?.color,
                          }}
                        >
                          {tech?.icon} {connectedTech}
                        </motion.div>
                      );
                    })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
