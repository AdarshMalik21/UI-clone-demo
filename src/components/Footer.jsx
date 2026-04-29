import React from "react";

const Footer = () => {
  return (
    <footer className="bg-orange-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">About Us</h3>
            <p className="text-orange-200">
              We are a leading financial services company, dedicated to
              providing the best financial solutions to our clients.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul>
              <li className="mb-2">
                <a href="#" className="text-orange-200 hover:text-white">
                  Home
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-orange-200 hover:text-white">
                  About
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-orange-200 hover:text-white">
                  Services
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-orange-200 hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-orange-200 hover:text-white">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-orange-200 hover:text-white">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-orange-200 hover:text-white">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-orange-200 hover:text-white">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Newsletter</h3>
            <p className="text-orange-200 mb-4">
              Subscribe to our newsletter to get the latest updates.
            </p>
            <form>
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2 rounded-lg text-slate-800"
              />
              <button className="w-full bg-orange-600 text-white font-bold py-2 px-4 rounded-lg mt-2 hover:bg-orange-700 transition duration-300">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="text-center text-orange-200 mt-8 border-t border-orange-700 pt-8">
          <p>&copy; 2024 Your Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
