import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const siteLanguages = {
  "Sun Konark Temple": ["English", "Hindi", "Odia"],
  "Golden Temple": ["English", "Hindi", "Punjabi"],
  "Kashi Vishwanath": ["English", "Hindi"],
  "Taj Mahal": ["English", "Hindi"],
  "Kedarnath Temple": ["English", "Hindi"],
  "Jama Masjid": ["English", "Hindi"]
};

const audioSources = {
  "Sun Konark Temple": {
    English: "/konark_en.mp3",
    Hindi: "/heritage-audio.mp3",
    Odia: "/konark_odia.mp3"
  },
  "Golden Temple": {
    English: "/golden_en.mp3",
    Hindi: "/golden_hi.mp3",
    Punjabi: "/golden_pa.mp3"
  },
  "Kashi Vishwanath": {
    English: "/kashi_en.mp3",
    Hindi: "/kashi_hi.mp3"
  },
  "Taj Mahal": {
    English: "/taj_en.mp3",
    Hindi: "/taj_hi.mp3"
  },
  "Kedarnath Temple": {
    English: "/kedarnath_en.mp3",
    Hindi: "/kedarnath_hi.mp3"
  },
  "Jama Masjid": {
    English: "/jama_en.mp3",
    Hindi: "/jama_hi.mp3"
  }
};

const AudioPlayer = ({ site }) => {
  const [language, setLanguage] = useState("");
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (site && siteLanguages[site]) {
      setLanguage(siteLanguages[site][0]);
      setIsPlaying(false);
      setProgress(0);
    }
  }, [site]);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }
      );
    }
  }, [site, language]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = playbackRate;
  }, [playbackRate]);

  const handlePlay = () => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.log("Playback failed:", err);
      });
    }
  };

  const handlePause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  const handleSeek = (e) => {
    if (audioRef.current) {
      const newTime = (e.target.value / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(e.target.value);
    }
  };

  if (!site) return null;

  return (
    <div ref={containerRef} className="w-full max-w-xl mx-auto bg-gradient-to-r from-[#3E2C20] to-[#8B5E34] p-1 rounded-xl shadow-lg my-4">
      <div className="bg-[#EFE6DD] rounded-lg p-4 flex flex-col md:flex-row items-center gap-4">

        {/* Logo */}
        <img
          src="/logo.png"
          alt="heritage"
          className="w-16 h-12 rounded-full border-2 border-[#8B5E34] shadow-md"
        />

        {/* Language & Playback Selectors */}
        <div className="flex flex-col md:flex-row items-center gap-4 w-full">
          <select
            value={language}
            onChange={(e) => { setLanguage(e.target.value); setIsPlaying(false); setProgress(0); }}
            className="border rounded-lg px-3 py-2 text-[#3E2C20] bg-[#EFE6DD] shadow-sm"
          >
            {siteLanguages[site].map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>

          <select
            value={playbackRate}
            onChange={(e) => setPlaybackRate(Number(e.target.value))}
            className="border rounded-lg px-3 py-2 text-[#3E2C20] bg-[#EFE6DD] shadow-sm"
          >
            <option value={0.5}>0.5x</option>
            <option value={0.75}>0.75x</option>
            <option value={1}>1x</option>
            <option value={1.25}>1.25x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
          </select>
        </div>

        {/* Audio Player */}
        <div className="flex flex-col w-full md:w-auto mt-2 md:mt-0">
          <audio
            ref={audioRef}
            src={audioSources[site][language]}
            onTimeUpdate={handleTimeUpdate}
            className="w-full"
          />
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="w-full mt-1"
          />

          {!isPlaying ? (
            <button
              onClick={handlePlay}
              className="bg-blue-600 text-white px-4 py-2 rounded-md shadow mt-2"
            >
              Play 
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="bg-red-600 text-white px-4 py-2 rounded-md shadow mt-2"
            >
              Pause
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default AudioPlayer;
