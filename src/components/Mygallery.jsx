import React from "react";

const Mygallery = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto mt-16">
      <h1 className="text-3xl font-bold text-center mb-6 text-[#8B5E34]">
        Explore Museum
      </h1>

      {/* Image 1 */}
      <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg mb-6">
        <img
          src="/museum1.jpg"
          alt="Museum Exterior"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Image 2 */}
      <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg mb-6">
        <img
          src="/museum2.jpg"
          alt="Museum Interior"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Museum Info */}
      <div className="bg-[#F5E6CC] p-6 rounded-2xl shadow-lg border border-[#C2A878]">
        <h2 className="text-2xl font-serif font-bold mb-4 text-[#3E2C20]">
          About the Museum
        </h2>
        <p className="text-[#4B3832] font-serif leading-relaxed">
          This museum showcases ancient artifacts, sculptures, and inscriptions
          from the Sun Konark Temple and nearby heritage sites. Visitors can
          explore the rich history, learn about the temple’s architecture, and
          experience interactive displays that bring the past to life.
        </p>
      </div>
    </div>
  );
};

export default Mygallery;
