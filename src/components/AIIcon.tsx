import { motion } from "framer-motion";

const AIIcon = ({ size = 60 }: { size?: number }) => {
  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      animate={{
        y: [0, -8, -3, -10, 0],
        rotate: [0, 2, -1, 3, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full gradient-accent opacity-30"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Inner circle */}
      <div
        className="relative rounded-full gradient-hero flex items-center justify-center shadow-glow"
        style={{ width: size * 0.85, height: size * 0.85 }}
      >
        {/* Pulsing inner ring */}
        <motion.div
          className="absolute inset-1 rounded-full border-2 border-primary-foreground/30"
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Cherry blossom emoji */}
        <span style={{ fontSize: size * 0.4 }}>🌸</span>
      </div>
      {/* Orbiting dots */}
      {[0, 120, 240].map((deg, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary"
          style={{
            top: "50%",
            left: "50%",
          }}
          animate={{
            x: [
              Math.cos((deg * Math.PI) / 180) * size * 0.55,
              Math.cos(((deg + 360) * Math.PI) / 180) * size * 0.55,
            ],
            y: [
              Math.sin((deg * Math.PI) / 180) * size * 0.55,
              Math.sin(((deg + 360) * Math.PI) / 180) * size * 0.55,
            ],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
            delay: i * 0.3,
          }}
        />
      ))}
    </motion.div>
  );
};

export default AIIcon;
