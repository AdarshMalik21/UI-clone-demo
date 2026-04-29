import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-orange-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-orange-600 text-sm font-extrabold text-white shadow-md shadow-orange-300/50">
            F24
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-wide text-orange-900">
              Funds24
            </p>
            <p className="text-xs text-orange-700">Financial Solutions</p>
          </div>
        </div>

        <div className="hidden md:block">
          <ul className="hidden items-center gap-7 text-sm font-semibold text-orange-900 md:flex">
            <li className="cursor-pointer transition-colors hover:text-orange-600">
              Home
            </li>
            <li className="cursor-pointer transition-colors hover:text-orange-600">
              Product
            </li>
            <li className="cursor-pointer transition-colors hover:text-orange-600">
              Services
            </li>
            <li className="cursor-pointer transition-colors hover:text-orange-600">
              About
            </li>
            <li className="cursor-pointer transition-colors hover:text-orange-600">
              Contact
            </li>
          </ul>
        </div>

        <div className="hidden md:block">
          <button className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white shadow-md shadow-orange-300/60 transition hover:bg-orange-700">
            Sign Up
          </button>
        </div>

        <button
          type="button"
          className="inline-flex items-center rounded-xl border border-orange-300 bg-white px-3 py-2 text-sm font-semibold text-orange-800 shadow-sm md:hidden"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div
        className={`mx-auto max-w-7xl overflow-hidden px-4 pb-0 transition-all duration-300 sm:px-6 lg:px-8 md:hidden ${
          isOpen ? "max-h-96 pb-4 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="rounded-2xl border border-orange-200 bg-white p-3 text-sm font-semibold text-orange-900 shadow-md shadow-orange-100">
          <li className="rounded-lg px-3 py-2 transition-colors hover:bg-orange-50">
            Home
          </li>
          <li className="rounded-lg px-3 py-2 transition-colors hover:bg-orange-50">
            Product
          </li>
          <li className="rounded-lg px-3 py-2 transition-colors hover:bg-orange-50">
            Services
          </li>
          <li className="rounded-lg px-3 py-2 transition-colors hover:bg-orange-50">
            About
          </li>
          <li className="rounded-lg px-3 py-2 transition-colors hover:bg-orange-50">
            Contact
          </li>
          <li className="pt-2">
            <button className="w-full rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white shadow-md shadow-orange-300/60 transition hover:bg-orange-700">
              Sign Up
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
