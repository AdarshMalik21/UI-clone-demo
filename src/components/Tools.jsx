import React from "react";

const Tools = () => {
  const tools = [
    {
      title: "Financial Tools",
      description:
        "A suite of calculators for loans, investments, and savings.",
      icon: "M13 10V3L4 14h7v7l9-11h-7z", // Example icon
    },
    {
      title: "Free Credit Score",
      description: "Check your credit score instantly and for free.",
      icon: "M12 8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z", // Example icon
    },
    {
      title: "Latest News",
      description: "Stay updated with the latest financial news and trends.",
      icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2zM5 6v12h14V6H5z", // Example icon
    },
    {
      title: "Investment Plans",
      description: "Explore various investment plans tailored for you.",
      icon: "M9 17l3-3 3 3 3-3", // Example icon
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800">
            Unleash the power of informed financial decisions
          </h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            with our comprehensive suite of tools and resources, designed to
            empower you at every step of your financial journey.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="bg-orange-50 rounded-lg shadow-lg p-8 flex flex-col items-center text-center transform transition duration-500 hover:scale-105"
            >
              <div className="bg-orange-600 text-white rounded-full p-4 mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={tool.icon}
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">
                {tool.title}
              </h3>
              <p className="text-slate-600">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
