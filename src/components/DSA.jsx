import React from "react";

const DSA = () => {
  const strengths = [
    {
      icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.938 4.125A9 9 0 1016.063 4.125M12 3v9",
      label: "Network",
    },
    {
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
      label: "Fast Processing",
    },
    {
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      label: "Trust",
    },
    {
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      label: "Customer Base",
    },
    {
      icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1.667a1.667 1.667 0 00-1.667-1.667h-1.666a1.667 1.667 0 00-1.667 1.667v1.667h5zm-2.5 10v1.667a1.667 1.667 0 01-1.667 1.667h-1.666a1.667 1.667 0 01-1.667-1.667v-1.667h5z",
      label: "Financial Growth",
    },
  ];

  return (
    <section className="bg-orange-50 py-20 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-slate-800">Our DSA Strengths</h2>
        <p className="text-slate-600 mt-4 mb-16 max-w-2xl mx-auto">
          Proven track record of excellence in financial services
        </p>

        <div className="relative h-64 md:h-96 w-full max-w-4xl mx-auto mb-16">
          {/* Dotted Arc */}
          <div className="absolute top-0 left-1/2 w-[200%] md:w-[150%] aspect-square -translate-x-1/2 rounded-b-full border-2 border-dashed border-slate-300"></div>

          {/* Icons on the arc */}
          {strengths.map((strength, index) => {
            const angle = (index / (strengths.length - 1)) * 180; // 0 to 180 degrees
            const radian = (angle - 180) * (Math.PI / 180); // Convert to radians and adjust for top-half circle
            const x = 50 + 45 * Math.cos(radian); // 45% radius for positioning
            const y = 90 + 45 * Math.sin(radian); // 90% to push it down

            const isHighlighted = index === 0;

            return (
              <div
                key={index}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-3 rounded-2xl shadow-lg transition-transform duration-300 hover:scale-110 ${isHighlighted ? "bg-orange-900 text-white" : "bg-white text-slate-800"}`}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  // Adjustments for mobile view would go here, but this is complex with inline styles.
                  // A better approach for responsiveness would be CSS classes and media queries.
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={strength.icon}
                  />
                </svg>
              </div>
            );
          })}
        </div>

        {/* Center Card */}
        <div className="relative bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md mx-auto -mt-24 md:-mt-48 z-10">
          <h3 className="text-5xl font-extrabold text-orange-600">50+</h3>
          <p className="text-xl font-bold text-slate-800 mt-2">
            Extensive Lender Network
          </p>
          <p className="text-slate-500 mt-4">
            Connected with 50+ banks and NBFCs for maximum choice and
            competitive rates.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DSA;
