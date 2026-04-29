import React from "react";

const About = () => {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              About Our Financial Services
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              We are a dedicated team of financial experts committed to helping
              you achieve your financial goals. With years of experience in the
              industry, we provide personalized financial advice and solutions
              to meet your unique needs. Our mission is to empower you with the
              knowledge and tools to make informed financial decisions.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Whether you're planning for retirement, investing in the stock
              market, or looking for the best loan options, we are here to guide
              you every step of the way.
            </p>
            <button className="bg-orange-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-700 transition duration-300">
              Read More
            </button>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="About Us"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
