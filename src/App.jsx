import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";

import SiteSelector from "./components/SiteSelector";
import Content from "./components/Content";
import Nav from "./components/Nav"; // ✅ Nav import

const App = () => {
  const [loading, setLoading] = useState(true);
  const [selectedSite, setSelectedSite] = useState(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (loading) {
      const tl = gsap.timeline();
      tl.fromTo(
        imgRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
      );
      tl.to(imgRef.current, {
        opacity: 0,
        duration: 0.8,
        delay: 2,
        onComplete: () => setLoading(false),
      });
    }
  }, [loading]);

  return (
    <div className="min-h-screen w-screen bg-[url('https://plus.unsplash.com/premium_photo-1700823214919-534b727a5bc1?w=1600&auto=format&fit=crop&q=80')] bg-cover bg-center bg-no-repeat bg-fixed relative">
      {loading ? (
        <Loader imgRef={imgRef} />
      ) : (
        <>
          {/* ✅ Nav upar hamesha render hoga */}
         <Nav setSelectedSite={setSelectedSite} selectedSite={selectedSite} />


          {/* ✅ Conditional Rendering */}
          {selectedSite ? (
            <Content selectedSite={selectedSite} />
          ) : (
            <SiteSelector setSelectedSite={setSelectedSite} />
          )}
        </>
      )}
    </div>
  );
};

const Loader = ({ imgRef }) => (
  <div className="absolute inset-0 flex justify-center items-center">
    <video
      ref={imgRef}
      src="/frontnew.mp4"
      className="max-w-[90vw] max-h-[90vh] object-contain"
      autoPlay
      loop
      muted
    />
  </div>
);

export default App;
