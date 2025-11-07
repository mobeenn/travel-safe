// src/components/hero/PhoneMockup.jsx
import { motion } from "framer-motion";

export default function PhoneMockup() {
   return (
      <motion.div
         initial={{ opacity: 0, y: 60 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.4, duration: 0.9 }}
         className="relative mt-16 scale-90 sm:scale-100 z-0 h-[300px]"
      >
         <div className="relative mx-auto w-[295px] h-[580px] bg-black rounded-[40px] border-10 border-black shadow-2xl overflow-hidden">
            <div className="bg-white h-full rounded-[30px] overflow-hidden relative p-4">
               {/* Status Bar */}
               <div className="flex justify-between items-center text-[10px] text-gray-700 mb-3">
                  <span>9:41</span>
                  <div className="flex items-center space-x-1">
                     <span aria-hidden>📶</span>
                     <span aria-hidden>📡</span>
                     <span aria-hidden>🔋</span>
                  </div>
               </div>

               {/* Notch */}
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 mt-3 bg-black rounded-2xl shadow-md" />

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
                                 alt="reporter 1"
                                 className="w-5 h-5 rounded-full border border-white"
                              />
                              <img
                                 src="https://randomuser.me/api/portraits/men/33.jpg"
                                 alt="reporter 2"
                                 className="w-5 h-5 rounded-full border border-white"
                              />
                              <img
                                 src="https://randomuser.me/api/portraits/men/12.jpg"
                                 alt="reporter 3"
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
   );
}
