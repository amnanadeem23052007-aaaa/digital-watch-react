import React, { useState, useEffect } from "react";

function Timer() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours24 = time.getHours();

  const day = time.toLocaleDateString("en-US", { weekday: "long" });
  const date = time.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const ampm = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 || 12;

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-gray-900 to-black 
                    px-4">

      {/* Watch Body */}
      <div
        className="
        bg-black 
        w-full max-w-xs sm:max-w-sm md:max-w-md
        rounded-3xl 
        px-6 sm:px-8 md:px-10
        py-6 sm:py-7 md:py-8
        shadow-2xl
        border-2 sm:border-4 border-gray-700
        hover:shadow-green-500/40
        transition-all duration-500
        "
      >
        {/* Day */}
        <p className="text-center text-gray-400 text-xs sm:text-sm tracking-widest">
          {day}
        </p>

        {/* Date */}
        <p className="text-center text-gray-500 text-[10px] sm:text-xs tracking-widest mb-3">
          {date}
        </p>

        {/* Time */}
        <div className="flex items-center justify-center gap-1 sm:gap-2 font-mono">
          <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-green-400 drop-shadow-[0_0_10px_#22c55e]">
            {hours12.toString().padStart(2, "0")}
          </span>

          <span className="text-4xl sm:text-5xl md:text-6xl text-green-400 animate-pulse">
            :
          </span>

          <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-green-400 drop-shadow-[0_0_10px_#22c55e]">
            {minutes.toString().padStart(2, "0")}
          </span>

          <span className="text-4xl sm:text-5xl md:text-6xl text-green-400 animate-pulse">
            :
          </span>

          <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-green-400 drop-shadow-[0_0_10px_#22c55e]">
            {seconds.toString().padStart(2, "0")}
          </span>

          <span className="ml-2 sm:ml-3 text-base sm:text-lg md:text-xl text-green-300 font-semibold">
            {ampm}
          </span>
        </div>

        {/* Label */}
        <p className="mt-4 text-center text-gray-500 text-[10px] sm:text-xs tracking-widest">
          DIGITAL WATCH
        </p>
      </div>
    </div>
  );
}

export default Timer;