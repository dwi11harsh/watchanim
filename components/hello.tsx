"use client";

import { useState } from "react";

interface HelloProps {
  name?: string;
  onGreeting?: (message: string) => void;
}

export function Hello({ name = "Anime Fan", onGreeting }: HelloProps) {
  const [greeting, setGreeting] = useState("");

  const handleGreeting = () => {
    const message = `Hello, ${name}! Welcome to Watch Anime!`;
    setGreeting(message);
    onGreeting?.(message);
  };

  return (
    <div className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
      <h2 className="mb-4 text-2xl font-bold">Welcome to Watch Anime</h2>
      <p className="mb-4 text-lg opacity-90">
        Discover and stream your favorite anime shows
      </p>
      <button
        onClick={handleGreeting}
        className="rounded-lg bg-white px-6 py-2 text-blue-600 transition-colors hover:bg-gray-100"
      >
        Say Hello
      </button>
      {greeting && (
        <p className="mt-4 rounded-lg bg-white/20 p-3 text-sm">{greeting}</p>
      )}
    </div>
  );
}
