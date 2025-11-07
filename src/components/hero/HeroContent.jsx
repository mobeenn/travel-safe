import { motion } from "framer-motion";

export default function HeroContent() {
   return (
      <motion.div
         initial={{ opacity: 0, y: 40 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8 }}
         className="z-10 max-w-3xl px-6"
      >
         <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mt-[190px]">
            <span className="inline-block bg-linear-to-b from-[rgba(94,94,94,1)] to-[rgba(0,0,0,1)] bg-clip-text text-transparent">
               AI-Powered Travel{" "}
               <span className="bg-linear-to-b from-[rgba(255,167,86,1)] to-[rgba(238,96,44,1)] bg-clip-text text-transparent">
                  Safety
               </span>
            </span>{" "}
            &{" "}
            <span className="inline-block bg-linear-to-b from-[rgba(94,94,94,1)] to-[rgba(0,0,0,1)] bg-clip-text text-transparent">
               Scam{" "}
               <span className="bg-linear-to-b from-[rgba(255,167,86,1)] to-[rgba(238,96,44,1)] bg-clip-text text-transparent">
                  Detection
               </span>
            </span>
         </h1>

         <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Protect yourself from scams with real-time alerts, verified
            community reports, and predictive AI safety mapping. Stay secure
            with TravelSafe.
         </p>

         <button className="mt-6 px-9 py-3 bg-[linear-gradient(181deg,#5e5e5e_18.12%,#000_99.57%)] text-white rounded-md cursor-pointer shadow-md transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            Get Started
         </button>
      </motion.div>
   );
}
