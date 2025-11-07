import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
   const [scrolled, setScrolled] = useState(false);
   const [menuOpen, setMenuOpen] = useState(false);

   useEffect(() => {
      const handleScroll = () => setScrolled(window.scrollY > 50);
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
   }, []);

   return (
      <motion.nav
         initial={{ opacity: 0, y: -20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.6 }}
         className="fixed top-4 left-0 right-0 z-50 flex justify-center"
      >
         <div
            className={`flex items-center justify-between md:justify-evenly ${
               scrolled
                  ? "w-[90%] md:w-[800px] rounded-4xl"
                  : "w-[95%] lg:w-full"
            } bg-white transition-all duration-500 px-4 sm:px-6 py-3`}
         >
            {/* Logo */}
            <div className="flex items-center space-x-2">
               <div className="w-5 h-5 bg-linear-to-br from-orange-400 to-red-500 rounded-md"></div>
               <h1 className="text-lg font-semibold text-gray-900">
                  TravelSafe
               </h1>
            </div>

            {/* Desktop Links */}
            <div
               className={`hidden md:flex items-center space-x-6 lg:space-x-8 text-sm font-medium text-gray-700 transition-all duration-500 ${
                  scrolled ? "ml-auto mr-[-130px]" : ""
               }`}
            >
               {["Home", "Product", "Pricing", "Blog"].map((item) => (
                  <a
                     key={item}
                     href="#"
                     className="px-3 py-1.5 rounded-full border border-transparent hover:border-[#f9f9f9] hover:bg-white transition-all duration-300"
                  >
                     {item}
                  </a>
               ))}
            </div>

            {/* Desktop Auth Buttons */}
            <motion.div
               animate={{
                  opacity: scrolled ? 0 : 1,
                  y: scrolled ? -20 : 0,
               }}
               transition={{ duration: 0.4 }}
               className={`hidden md:flex items-center space-x-2 ${
                  scrolled ? "pointer-events-none" : ""
               }`}
            >
               <button className="px-4 py-1.5 border border-gray-300 rounded-md text-sm font-semibold transition-all duration-300 cursor-pointer hover:-translate-y-0.5 hover:bg-gray-100">
                  Login
               </button>
               <button className="px-4 py-1.5 rounded-md text-sm font-semibold text-white bg-linear-to-b from-gray-800 to-black transition-all duration-300 cursor-pointer hover:-translate-y-0.5 hover:from-black hover:to-gray-900">
                  Signup
               </button>
            </motion.div>

            {/* Mobile Menu Button */}
            <button
               onClick={() => setMenuOpen(!menuOpen)}
               className="md:hidden text-gray-700 focus:outline-none"
            >
               {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
         </div>

         {/* Mobile Menu Dropdown */}
         {menuOpen && (
            <motion.div
               initial={{ opacity: 0, y: -10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               className="absolute top-[70px] left-1/2 -translate-x-1/2 bg-white w-[90%] rounded-2xl shadow-lg p-4 flex flex-col items-center space-y-4 md:hidden"
            >
               {["Home", "Product", "Pricing", "Blog"].map((item) => (
                  <a
                     key={item}
                     href="#"
                     className="w-full text-center py-2 rounded-full hover:bg-gray-100 transition-all"
                     onClick={() => setMenuOpen(false)}
                  >
                     {item}
                  </a>
               ))}
            </motion.div>
         )}
      </motion.nav>
   );
}
