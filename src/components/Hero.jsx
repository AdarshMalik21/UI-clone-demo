import React from "react";

const Hero = () => {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">
        <div className="space-y-5">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-orange-950 sm:text-4xl lg:text-5xl">
            Fast &amp; Secure Financial Services
          </h1>

          <p className="text-lg font-semibold text-orange-800 sm:text-xl">
            Funds24.in
          </p>

          <p className="max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
            As a certified Direct Selling Agent (DSA), we provide access to
            multiple lenders, transparent comparisons, and a fully digital
            experience. Your financial goals, simplified.
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <button
              type="button"
              className="rounded-2xl bg-orange-700 px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-300/60 transition hover:bg-orange-800"
            >
              Check Eligibility
            </button>

            <button
              type="button"
              className="rounded-2xl border border-orange-300 bg-white px-6 py-3 text-sm font-bold text-orange-800 transition hover:bg-orange-50"
            >
              Explore Products
            </button>
          </div>
        </div>

        <div className="flex h-full self-stretch flex-col justify-center rounded-3xl bg-orange-900 p-7 shadow-2xl shadow-orange-900/20 sm:p-9">
          <p className="text-2xl font-bold text-white sm:text-3xl">
            Financial Solutions
          </p>
          <p className="mt-2 text-lg font-semibold text-orange-100 sm:text-xl">
            Tailored for You
          </p>
          <p className="mt-4 text-sm text-orange-200 sm:text-base">
            Quick approval • Minimal documentation
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
