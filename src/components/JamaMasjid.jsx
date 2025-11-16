import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle } from "lucide-react";
import SplitText from "./SplitText";
import AudioPlayer from "./AudioPlayer";

gsap.registerPlugin(ScrollTrigger);

const JamaMasjid = () => {
  const containerRef = useRef(null);
  const modelsContainerRef = useRef(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [showNearby, setShowNearby] = useState(false);
  const [mode, setMode] = useState("image");

  useEffect(() => {
    const sections = gsap.utils.toArray(containerRef.current.querySelectorAll(".animate-section"));

    gsap.from(sections, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 95%",
        toggleActions: "play none none none",
        once: true,
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
    });

    if (modelsContainerRef.current) {
      const models = gsap.utils.toArray(modelsContainerRef.current.querySelectorAll(".animate-model"));
      gsap.from(models, {
        scrollTrigger: {
          trigger: modelsContainerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
          once: true,
        },
        opacity: 0,
        y: 80,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen overflow-y-auto text-[#EFE6DD]"
      style={{
        backgroundImage: "url('https://i.pinimg.com/736x/a1/ab/52/a1ab52b216443570a2c2481dca70bfa3.jpg')",
        backgroundRepeat: "repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      <div className="relative z-10 max-w-6xl mx-auto p-6">

        {/* Animated Heading */}
        <div className="animate-section flex justify-center mt-16 mb-6 text-[#6b4d2f]">
          <SplitText
            text="Jama Masjid"
            className="text-3xl md:text-4xl font-semibold text-center"
            delay={100}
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

        {/* Image / 3D / VR */}
        <div ref={modelsContainerRef} className="animate-section w-full h-[400px] md:h-[500px] mb-6 flex items-center justify-center">
          {mode === "image" && (
            <img
              src="./jamaMasjidPhoto.jpg"
              alt="Jama Masjid"
              className="w-full h-full object-contain rounded-lg shadow-md animate-model"
            />
          )}
          {mode === "3d" && (
            <iframe
              title="Jama Masjid 3D"
              src="https://sketchfab.com/models/xxxxxxxx/embed" // Replace with correct model URL
              frameBorder="0"
              allowFullScreen
              loading="lazy"
              className="w-full h-full rounded-lg shadow-md animate-model"
            />
          )}
          {mode === "vr" && (
            <div className="w-full h-full rounded-lg shadow-md animate-model">
              <a-scene embedded style={{ width: "100%", height: "100%" }}>
                <a-videosphere src="/Jamamasjid.mp4" rotation="0 -90 0" />
                <a-camera />
              </a-scene>
            </div>
          )}
        </div>

        {/* Mode Switch Buttons */}
        <div className="animate-section flex flex-wrap justify-center gap-4 mb-6">
          <button onClick={() => setMode("vr")} className={`px-4 py-2 rounded-lg shadow transition ${mode === "vr" ? "bg-blue-700 text-white" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
            View in VR
          </button>
          <button onClick={() => setMode("3d")} className={`px-4 py-2 rounded-lg shadow transition ${mode === "3d" ? "bg-green-700 text-white" : "bg-green-600 text-white hover:bg-green-700"}`}>
            View in 3D
          </button>
          <button onClick={() => setMode("image")} className={`px-4 py-2 rounded-lg shadow transition ${mode === "image" ? "bg-gray-700 text-white" : "bg-gray-600 text-white hover:bg-gray-700"}`}>
            Back to Image
          </button>
        </div>

        {/* Audio Section */}
        <div className="animate-section mb-6 flex justify-center">
          <AudioPlayer site="Jama Masjid" audioSrc="/jamamasjid-audio.mp3" />
        </div>

        {/* Info Bullet Points */}
        <div className="animate-section bg-[#F5E6CC] p-6 rounded-2xl mb-6 shadow-lg border border-[#C2A878]">
          <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4 text-[#3E2C20]">About Jama Masjid</h2>
          <ul className="list-disc ml-6 space-y-2 text-[#4B3832] font-serif leading-relaxed">
            <li>Located in Delhi, India</li>
            <li>One of the largest mosques in India</li>
            <li>Constructed by Mughal Emperor Shah Jahan in 1656</li>
            <li>Famous for its grand courtyard and red sandstone architecture</li>
            <li>Central place of worship for Muslims in Delhi</li>
            <li>Can accommodate over 25,000 devotees at a time</li>
          </ul>
        </div>


        {/* models */}
                <div className="animate-section models-container grid grid-cols-1 md:grid-cols-2 gap-6 text-center mb-6">
          <div className="animate-model">
            <div className="w-full h-64 md:h-64 bg-gray-200 rounded-lg mb-2 flex items-center justify-center">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Ce_c-PotD3zlU5Q1ScKCwkOicQraw5Y8aQ&s" alt="Present" className="w-full h-full object-cover rounded-lg" />
            </div>
            <p>Present Model</p>
          </div>
          <div className="animate-model">
            <div className="w-full h-64 md:h-64 bg-gray-200 rounded-lg mb-2 flex items-center justify-center">
              <img src="/jamamasjidReconstruction.jpg" alt="Future" className="w-full h-full object-cover rounded-lg" />
            </div>
            <p>Future (Reconstruction)</p>
          </div>
        </div>
        {/* Explore Nearby */}
        <div className="flex justify-center mb-6 relative z-50">
          <button onClick={() => setShowNearby(!showNearby)} className="bg-purple-600 text-white px-5 py-3 rounded-lg shadow hover:bg-purple-700 transition">
            Explore Nearby Hidden Items
          </button>

          {showNearby && (
            <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-gray-800 text-white rounded-lg shadow-lg border border-gray-700 z-50">
              <ul className="flex flex-col divide-y divide-gray-700">
                <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">Red Fort</li>
                <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">Chandni Chowk</li>
                <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">Raj Ghat</li>
                <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">Jantar Mantar</li>
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="animate-section text-center py-4 border-t mt-6 text-gray-600">
          © 2025 Heritage Project
        </footer>

        {/* Chatbot */}
        <button onClick={() => setChatOpen(!chatOpen)} className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition z-50">
          <MessageCircle size={24} />
        </button>

        {chatOpen && (
          <div className="fixed bottom-20 right-6 w-72 h-96 bg-white shadow-2xl rounded-xl border flex flex-col z-50">
            <div className="p-3 bg-blue-600 text-white rounded-t-xl">Heritage Chatbot</div>
            <div className="flex-1 p-3 overflow-y-auto text-sm text-gray-700">
              <p><b>Bot:</b> Hello! Ask me anything about Jama Masjid.</p>
            </div>
            <div className="p-2 border-t flex">
              <input type="text" placeholder="Type a message..." className="flex-1 border rounded-lg px-2 py-1 text-sm" />
              <button className="ml-2 bg-blue-600 text-white px-3 py-1 rounded-lg">Send</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default JamaMasjid;
