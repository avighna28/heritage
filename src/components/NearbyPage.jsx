import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const nearbyPlaces = [
  {
    name: "Chandrabhaga Beach",
    img: "https://www.odishatourism.gov.in/content/dam/tourism/home/discover/attractions/beaches/chandrabhaga/Chandrabhaga-Beach-2.jpg",
    desc: "A serene beach just 3 km from Konark, famous for sunrise views.",
  },
  {
    name: "Ramachandi Temple",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/82/Ramachandi_temple.jpg",
    desc: "Ancient temple dedicated to Goddess Ramachandi, located by the Kushabhadra River.",
  },
  {
    name: "Puri Jagannath Temple",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Jagannath_Temple_Puri_2019.jpg",
    desc: "One of the Char Dham pilgrimage sites, located 35 km from Konark.",
  },
  {
    name: "Raghurajpur Art Village",
    img: "https://www.holidify.com/images/cmsuploads/compressed/Raghurajpur_artists_at_work_20180308131117.jpg",
    desc: "Famous heritage crafts village known for Pattachitra paintings and cultural performances.",
  },
];

const Nearby = () => {
  useEffect(() => {
    gsap.from(".gem-card", {
      scrollTrigger: {
        trigger: ".gems-grid",
        start: "top 80%",
      },
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.3,
      ease: "power3.out",
    });
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto mt-16">
      <h1 className="text-3xl font-bold text-center mb-8 text-[#8B5E34]">
        Nearby Hidden Gems
      </h1>

      <div className="gems-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {nearbyPlaces.map((place, index) => (
          <div
            key={index}
            className="gem-card bg-[#F5E6CC] rounded-xl shadow-lg overflow-hidden border border-[#C2A878]"
          >
            <img
              src={place.img}
              alt={place.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-[#3E2C20] mb-2">
                {place.name}
              </h2>
              <p className="text-[#4B3832] text-sm leading-relaxed">
                {place.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Nearby;
