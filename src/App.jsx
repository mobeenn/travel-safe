import "./App.css";
import Navbar from "./components/Navbar";
import TravelSafetyHero from "./components/hero/TravelSafetyHero";

function App() {
   return (
      <>
         <Navbar />
         <div className="mt-18">
            <TravelSafetyHero />
         </div>
      </>
   );
}

export default App;
