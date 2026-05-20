// useState data ko store karta hai jo change ho sakta hai
// useEffect kisi kaam ko automatically chalata hai



//                                                            ---------Digital Watch ------------

import React, { useState, useEffect } from "react";
function Timer() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
                                                                                // setInterval → har 1 second baad kaam kare
                                                                                // setTime(new Date()) → time update kare
                                                                                // [] → sirf 1 dafa effect chale (component load par)
                                                                                 // clearInterval → component band ho to timer bhi band
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Time values
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours24 = time.getHours();

  // Day & Date
  const day = time.toLocaleDateString("en-US", { weekday: "long" });
  const date = time.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  // AM / PM
  const ampm = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 || 12;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
      
      {/* Watch Body */}
      <div className="bg-black rounded-3xl px-10 py-8 shadow-2xl 
                      border-4 border-gray-700 
                      hover:shadow-indigo-500/40 transition duration-500">

        {/* Day */}
        <p className="text-center text-gray-400 text-sm tracking-widest">
          {day}
        </p>

        {/* Date */}
        <p className="text-center text-gray-500 text-xs tracking-widest mb-3">
          {date}
        </p>

        {/* Time */}
        <div className="flex items-center justify-center gap-2 font-mono">
          <span className="text-5xl md:text-6xl font-bold text-green-400 drop-shadow-[0_0_10px_#22c55e]">
            {hours12.toString().padStart(2, "0")}
          </span>

          <span className="text-5xl text-green-400 animate-pulse">:</span>

          <span className="text-5xl md:text-6xl font-bold text-green-400 drop-shadow-[0_0_10px_#22c55e]">
            {minutes.toString().padStart(2, "0")}
          </span>

          <span className="text-5xl text-green-400 animate-pulse">:</span>

          <span className="text-5xl md:text-6xl font-bold text-green-400 drop-shadow-[0_0_10px_#22c55e]">
            {seconds.toString().padStart(2, "0")}
          </span>

          <span className="ml-3 text-xl text-green-300 font-semibold">
            {ampm}
          </span>
        </div>

        {/* Label */}
        <p className="mt-4 text-center text-gray-500 text-xs tracking-widest">
          DIGITAL WATCH
        </p>
      </div>
    </div>
  );
}

export default Timer;



//                                              