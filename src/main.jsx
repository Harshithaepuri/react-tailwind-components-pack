import React from "react";
import ReactDOM from "react-dom/client";
import HeroCTA from "./HeroCTA.jsx";
import PricingCards from "./PricingCards.jsx";
import TestimonialCarousel from "./TestimonialCarousel.jsx";
import "./index.css";

function App(){
  return (
    <div className="bg-gray-50 min-h-screen">
      <HeroCTA />
      <PricingCards />
      <TestimonialCarousel />
    </div>
  )
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);