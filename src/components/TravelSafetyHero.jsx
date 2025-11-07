import { motion } from "framer-motion";

export default function TravelSafetyHero() {
   return (
      <div className="relative flex flex-col items-center justify-center rounded-4xl text-center min-h-screen w-full max-w-[1250px] mx-auto overflow-hidden bg-[linear-gradient(to_bottom,#ffffff_40%,#f99359_60%,#fcac80_75%,#ffe2d3_100%)]">
         {/* 🔆 Glowing Circular Background */}
         <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
            {/* Outer Faint Ring */}
            <div
               className="absolute z-0 rounded-full border border-white/30"
               style={{ width: "1400px", height: "1400px" }}
            ></div>

            {/* Middle Glow Ring */}
            {/* 🔆 Glowing Circular Background */}
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
               {/* Outer Faint Ring */}
               <motion.div
                  className="absolute z-0 rounded-full border border-white/30"
                  style={{ width: "1400px", height: "1400px" }}
                  animate={{
                     scale: [1, 1.05, 1],
                     opacity: [0.9, 1, 0.9],
                     rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                     duration: 10,
                     repeat: Infinity,
                     ease: "easeInOut",
                  }}
               ></motion.div>

               {/* Middle Glow Ring */}
               <motion.div
                  className="absolute z-0 rounded-full border border-white"
                  style={{
                     width: "1100px",
                     height: "1100px",
                     clipPath: "circle(50% at 50% 50%)",
                     background:
                        "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0.8) 20%, rgba(255,255,255,0.4) 40%, rgba(255,255,255,0) 60%)",
                  }}
                  animate={{
                     scale: [1, 1.03, 1],
                     opacity: [0.7, 1, 0.7],
                     rotate: [0, -5, 5, 0],
                  }}
                  transition={{
                     duration: 12,
                     repeat: Infinity,
                     ease: "easeInOut",
                  }}
               ></motion.div>

               {/* Inner Soft Glow */}
               <motion.div
                  className="absolute bg-white/5 z-2 rounded-full border border-[rgba(255,255,255,0.1)] shadow-[0_0_200px_80px_rgba(255,255,255,0.1)]"
                  style={{
                     width: "800px",
                     height: "800px",
                  }}
                  animate={{
                     scale: [1, 1.04, 1],
                     opacity: [0.6, 0.9, 0.6],
                     rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                     duration: 9,
                     repeat: Infinity,
                     ease: "easeInOut",
                  }}
               ></motion.div>
            </div>
         </div>

         {/* 🟠 Background gradient overlay */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(250,152,96,0.35),transparent_70%)] pointer-events-none"></div>

         {/* 🌟 Main content */}
         <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10 max-w-3xl px-6"
         >
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mt-[100px]">
               AI-Powered Travel <span className="text-orange-500">Safety</span>{" "}
               & Scam <span className="text-orange-500">Detection</span>
            </h1>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
               Protect yourself from scams with real-time alerts, verified
               community reports, and predictive AI safety mapping. Stay secure
               with TravelSafe.
            </p>

            <button className="mt-6 px-9 py-3 bg-[linear-gradient(181deg,_#5e5e5e_18.12%,_#000_99.57%)] text-white rounded-[6px] cursor-pointer shadow-md transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
               Get Started
            </button>
         </motion.div>

         {/* 📱 Phone mockup */}
         <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="relative mt-16 scale-90 sm:scale-100 z-0  h-[300px]"
         >
            <div className="relative mx-auto w-[295px] h-[580px] bg-black rounded-[40px] border-[10px] border-black shadow-2xl overflow-hidden">
               <div className="bg-white h-full rounded-[30px] overflow-hidden relative p-4">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center text-[10px] text-gray-700 mb-3">
                     <span>9:41</span>
                     <div className="flex items-center space-x-1">
                        <span>📶</span>
                        <span>📡</span>
                        <span>🔋</span>
                     </div>
                  </div>

                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 mt-3 bg-black rounded-2xl shadow-md"></div>

                  {/* Header */}
                  <div className="flex justify-between items-center mb-3 mt-2">
                     <h2 className="font-semibold text-gray-800 text-sm">
                        Safety Alerts
                     </h2>
                     <span className="text-xs text-orange-500 cursor-pointer">
                        See all
                     </span>
                  </div>

                  {/* Alerts */}
                  <div className="space-y-3">
                     <div className="p-3 bg-orange-100 rounded-xl text-left">
                        <p className="text-xs font-semibold text-gray-700">
                           High Risk: Taxi Scam Zone
                        </p>
                        <p className="text-xs text-gray-500 mb-2">
                           0.5 km away - Paris, France
                        </p>

                        <div className="flex justify-between items-start">
                           <div className="flex flex-col items-start">
                              <div className="flex -space-x-2 mb-1">
                                 <img
                                    src="https://randomuser.me/api/portraits/women/44.jpg"
                                    className="w-5 h-5 rounded-full border border-white"
                                 />
                                 <img
                                    src="https://randomuser.me/api/portraits/men/33.jpg"
                                    className="w-5 h-5 rounded-full border border-white"
                                 />
                                 <img
                                    src="https://randomuser.me/api/portraits/men/12.jpg"
                                    className="w-5 h-5 rounded-full border border-white"
                                 />
                              </div>
                              <p className="text-[10px] text-gray-500">
                                 12 reports today
                              </p>
                           </div>

                           <button className="text-[10px] px-2 py-1 bg-orange-200 text-gray-700 rounded-md h-fit">
                              Scam Alert
                           </button>
                        </div>
                     </div>

                     <div className="p-3 bg-blue-50 rounded-xl text-left">
                        <p className="text-xs font-semibold text-gray-700">
                           Safe Zone: Verified Vendor
                        </p>
                        <p className="text-xs text-gray-500">
                           1.2 km away - Barcelona, Spain
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </motion.div>
      </div>
   );
}
