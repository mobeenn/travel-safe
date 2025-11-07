import { motion } from "framer-motion";

export default function GlowBackground() {
   return (
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
         <motion.div
            className="absolute z-0 rounded-full border border-white/30"
            style={{ width: "1400px", height: "1400px" }}
            animate={{
               scale: [1, 1.05, 1],
               opacity: [0.9, 1, 0.9],
               rotate: [0, 10, -10, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
         />
         <motion.div
            className="absolute z-0 rounded-full border border-white"
            style={{
               width: "1100px",
               height: "1100px",
               background:
                  "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0.8) 20%, rgba(255,255,255,0.4) 40%, rgba(255,255,255,0) 60%)",
            }}
            animate={{
               scale: [1, 1.03, 1],
               opacity: [0.7, 1, 0.7],
               rotate: [0, -5, 5, 0],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
         />
         <motion.div
            className="absolute bg-white/5 z-2 rounded-full border border-[rgba(255,255,255,0.1)] shadow-[0_0_200px_80px_rgba(255,255,255,0.1)]"
            style={{ width: "800px", height: "800px" }}
            animate={{
               scale: [1, 1.04, 1],
               opacity: [0.6, 0.9, 0.6],
               rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
         />
      </div>
   );
}
