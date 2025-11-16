import React, { useEffect, useRef } from "react";
import gsap from "gsap";

import HeritagePage from "./HeritagePage";   // Sun Konark
import GoldenTemple from "./GoldenTemple";
import KashiVishwanath from "./KashiVishwanath";
import TajMahal from "./TajMahal";
import KedarnathTemple from "./KedarnathTemple";
import JamaMasjid from "./JamaMasjid";
import Nav from "./Nav";

const Content = ({ selectedSite }) => {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
  }, []);

  const renderHeritageContent = () => {
    switch (selectedSite) {
      case "sun-konark":
        return <HeritagePage />;
      case "golden-temple":
        return <GoldenTemple />;
      case "kashi-vishwanath":
        return <KashiVishwanath />;
      case "taj-mahal":
        return <TajMahal />;
      case "kedarnath-temple":
        return <KedarnathTemple />;
      case "jama-masjid":
        return <JamaMasjid />;
      default:
        return <div className="p-8 text-white">Select a site to see more</div>;
    }
  };

  return (
    <div
      ref={heroRef}
      className="relative w-full min-h-screen text-[#EFE6DD] overflow-y-auto"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/736x/a1/ab/52/a1ab52b216443570a2c2481dca70bfa3.jpg')",
        backgroundRepeat: "repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/40 z-0"></div>
      <Nav/>
      <div className="relative z-10">{renderHeritageContent()}</div>
    </div>
  );
};

export default Content;

