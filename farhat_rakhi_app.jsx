// Farhat Rakhi — single-file React component (default export)
// Place this file in a Vite + React project (e.g. created with `npm create vite@latest my-app --template react`)
// Required: Tailwind CSS and Framer Motion installed.
// Put your assets (img1.jpg, img2.jpg, img3.jpg, song.mp3) into `/public/assets/`.

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// NOTE: images and audio are loaded from /assets folder in public
const IMAGES = [
  "/assets/img1.jpg",
  "/assets/img2.jpg",
  "/assets/img3.jpg",
];
const AUDIO_SRC = "/assets/song.mp3";

export default function App() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // advance slideshow every 4.2s
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % IMAGES.length);
    }, 4200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (playing) audioRef.current?.play().catch(() => {});
    else audioRef.current?.pause();
  }, [playing]);

  useEffect(() => {
    // try autoplay (may be blocked on some browsers) — start muted as fallback
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0.9;
    a.loop = true;
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 to-pink-100 p-6">
      <div className="max-w-3xl w-full bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-pink-200">
        <header className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-extrabold text-pink-600">Happy Raksha Bandhan, Farhat ❤️</h1>
          <div>
            <button
              onClick={() => setPlaying((s) => !s)}
              className="px-4 py-2 rounded-full bg-pink-500 text-white font-medium shadow hover:scale-105 active:scale-95 focus:outline-none"
            >
              {playing ? "Pause Music" : "Play Music"}
            </button>
          </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <section className="order-2 md:order-1">
            <p className="text-gray-700 leading-relaxed text-lg">
              On this special day, I just want to say how grateful I am to have you as my sister.
              You are my best friend, my support, and my joy. May this bond of love and care always stay
              strong. Happy Rakhi! 💖
            </p>

            <div className="mt-6 flex gap-3">
              <a
                className="px-4 py-2 rounded-lg bg-white border border-pink-200 shadow text-pink-600 font-semibold"
                href="#share"
                onClick={(e) => {
                  e.preventDefault();
                  navigator.share?.({ title: "Happy Rakhi — Farhat", text: "Happy Raksha Bandhan, Farhat!", url: window.location.href });
                }}
              >
                Share
              </a>

              <button
                className="px-4 py-2 rounded-lg bg-pink-50 border border-pink-200 text-pink-700 font-medium"
                onClick={() => setIndex(0)}
              >
                Replay
              </button>
            </div>
          </section>

          <section className="order-1 md:order-2 flex items-center justify-center">
            <div className="w-full max-w-xl relative">
              <div className="rounded-xl overflow-hidden shadow-xl border border-pink-100">
                <AnimatePresence initial={false} mode="wait">
                  <motion.img
                    key={index}
                    src={IMAGES[index]}
                    alt={`Farhat ${index + 1}`}
                    initial={{ opacity: 0, scale: 0.96, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -10 }}
                    transition={{ duration: 0.9 }}
                    className="w-full h-72 object-cover"
                  />
                </AnimatePresence>

                <div className="absolute left-4 bottom-4 flex gap-2">
                  {IMAGES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      className={`w-3 h-3 rounded-full ${i === index ? "bg-pink-600" : "bg-white/70 border border-pink-200"}`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4 text-center text-sm text-gray-500">Slide {index + 1} of {IMAGES.length}</div>
            </div>
          </section>
        </main>

        <footer className="mt-6 text-center text-sm text-gray-500">
          Made with ❤️ for Farhat — Happy Rakhi!
        </footer>
      </div>

      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" />
    </div>
  );
}

/*
README / Deployment notes (put in project README):

1) Create Vite React app (example):
   npm create vite@latest farhat-rakhi -- --template react
   cd farhat-rakhi

2) Install dependencies:
   npm install
   npm install framer-motion

3) Install Tailwind CSS (recommended):
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p

   Add to tailwind.config.js:
     content: ["./index.html", "./src/**/*.{js,jsx}"]

   In src/index.css add:
     @tailwind base;\n@tailwind components;\n@tailwind utilities;

   Import './index.css' in main.jsx

4) Replace src/App.jsx with this file's component (or import it).

5) Put your assets into the project's `public/assets/` folder:
   public/assets/img1.jpg
   public/assets/img2.jpg
   public/assets/img3.jpg
   public/assets/song.mp3

6) Run locally to test:
   npm run dev

7) Deploy to Vercel:
   - Push to GitHub and import into Vercel, or use Vercel CLI.

Notes about autoplay: many browsers block autoplay with sound. The page uses a Play/Pause button — clicking it will start music reliably.
*/
