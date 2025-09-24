"use client";

import BirthdayCard from "@/components/birthday_card";
import { useEffect, useRef, useState } from "react";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import MailImage from "../components/mail_image";
// import BreathingImage from "./BreathingImage";

export default function Home() {
  const [slide, setSlide] = useState(1);
  const [name, setName] = useState("Marina");

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playAudio = async () => {
    try {
      await audioRef!.current!.play(); // Attempt to play the audio
      setIsPlaying(true); // Set playing state to true once playback starts
    } catch (error) {
      console.error('Error playing audio:', error);
    }

  };

  // Auto play audio after the audio element is loaded
  useEffect(() => {
    playAudio(); // Call play function when component is mounted
  }, []); // Run once when the component mounts

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-gradient-to-br from-slate-950 to-purple-950">
      {slide === 1 && (
        <MailImage
          onClick={() => { setSlide(3); playAudio(); }} />
      )}
      {slide === 2 && (
        <div className="flex flex-col items-center justify-center h-screen p-5">
          <div className="transition-all duration-300 ease-in-out max-w-sm w-full bg-pink-100 rounded-2xl shadow-lg p-6 flex flex-col items-center">
            <h2 className="text-2xl font-semibold text-pink-800 mb-4">Masukan Nama Kamu</h2>
            <input
              type="text"
              placeholder="Nama Kamu"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 border border-gray-300 text-pink-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

            <button
              type="button"
              onClick={() => name === "" ? alert("Nama tidak boleh kosong") : setSlide(3)}
              className="mt-4 bg-pink-600 text-white py-2 px-4 rounded-lg hover:bg-pink-700 transition duration-300"
            >
              OK
            </button>
          </div>
        </div>
      )}
      {slide === 3 && (
        <BirthdayCard name={name} />
      )}
      {/* AUDIO PLAYER */}
      <div className="text-center fixed bottom-5 right-5 z-50">
        <audio
          ref={audioRef}
          src="/song.mp3"
          preload="auto"
          loop
          onCanPlay={playAudio}
        />
        <button
          onClick={handlePlayPause}
          className="bg-white rounded-full w-16 h-16 flex justify-center items-center border-none cursor-pointer opacity-20 shadow-md"
        >
          {isPlaying ? (
            <FaVolumeMute size={30} color="gray" />
          ) : (
            <FaVolumeUp size={30} color="gray" />
          )}
        </button>
      </div>
    </div >
  );
}
