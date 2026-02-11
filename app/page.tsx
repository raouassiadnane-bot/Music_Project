"use client";

import React, { useState } from "react";
import MoodButton from "../components/MoodButton";
import MoodDisplay from "../components/MoodDisplay";
import { moods } from "../data/moods";

export default function Home() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const keys = Object.keys(moods);

  const bgClass = selectedMood
    ? moods[selectedMood].color.split(" ").find((c: string) => c.startsWith("bg-"))
    : "bg-zinc-50";

  return (
    <div className={`${bgClass} transition-colors duration-500 min-h-screen flex items-center justify-center font-sans py-16`}>
      <main className="w-full max-w-3xl p-8">
        <section className="mx-auto rounded-3xl bg-white/60 dark:bg-black/40 backdrop-blur-md p-8 shadow-xl transition-all duration-500">
          <h1 className="text-3xl font-bold mb-4 text-center">Mood Music Player</h1>

          <div className="flex justify-center gap-3 mb-6 flex-wrap">
            {keys.map((k) => (
              <MoodButton key={k} mood={k} onClick={setSelectedMood} active={k === selectedMood} />
            ))}
          </div>

          <div className="flex justify-center">
            <MoodDisplay moodData={selectedMood ? moods[selectedMood] : null} />
          </div>
        </section>
      </main>
    </div>
  );
}
