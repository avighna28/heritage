import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitText from "./SplitText";
import ShinyText from "./ShinyText";
import Nav from './Nav'
const SiteSelector = ({ state, setSelectedSite }) => {
  const containerRef = useRef(null);

 const sites = [
  { name: "Sun Konark Temple", key: "sun-konark" },
  { name: "Golden Temple", key: "golden-temple" },
  { name: "Kashi Vishwanath", key: "kashi-vishwanath" },
  { name: "Taj Mahal", key: "taj-mahal" },
  { name: "Kedarnath Temple", key: "kedarnath-temple" },
  { name: "Jama Masjid", key: "jama-masjid" },
];


  useEffect(() => {
    // Animate heading
    gsap.from(".animate-section", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });

    // Animate buttons
    const buttons = containerRef.current.querySelectorAll("button");
    buttons.forEach((btn, index) => {
      const direction = index % 2 === 0 ? 100 : -100;
      gsap.fromTo(
        btn,
        { opacity: 0, x: direction },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: index * 0.15 + 0.4,
          ease: "power3.out",
        }
      );
    });
  }, []);

  return (
    <div
    ref={containerRef}
    className="absolute inset-0 flex flex-col justify-center items-center"
    >
      {/* Heading */}
      <div className="animate-section flex justify-center mt-16 mb-6 text-[#5a4228]">
        <SplitText
          text="Select Cultural Heritage Site"
          className="text-3xl md:text-4xl font-semibold text-center"
          delay={50}
          duration={0.4}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          />
      </div>
          <Nav/>
      {/* Buttons */}
    {sites.map((site) => (
 <button
  key={site.key}
  onClick={() => setSelectedSite(site.key)}
  className="bg-[#1f1f1f] hover:bg-[#333] px-8 py-3 mb-4 w-72 rounded-xl shadow-2xl flex justify-center items-center transition-all duration-300"
>
  <ShinyText text={site.name} speed={2.5} className="text-lg" />
</button>


))}

    </div>
  );
};

export default SiteSelector;
