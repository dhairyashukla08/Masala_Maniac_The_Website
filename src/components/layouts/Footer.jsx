import React, { useState, useEffect } from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaArrowUp, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const slogans = [
    "Taste the Difference!",
    "Where Flavor Meets Passion.",
    "Good Food, Good Mood.",
    "Savor Every Bite."
  ];
  const [currentSlogan, setCurrentSlogan] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlogan((prev) => (prev + 1) % slogans.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/919950827808?text=Hello%20Masala%20Maniac!%20I%20have%20a%20query%20about%20your%20menu%20or%20services.", "_blank");
  };

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')]"></div>

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-10 text-sm">
        {/* Column 1: Address + Opening Hours */}
        <div>
          <h3 className="text-xl font-bold text-yellow-400 mb-3">Our Address</h3>
          <p className="text-lg font-semibold text-gray-200">Masala Maniac</p>
          <p className="text-lg font-semibold text-gray-200">123 Flavor Street, Food City, India</p>
          <p className="text-lg font-semibold text-gray-200 mt-2">📞 +91 99508 27808</p>

          <h3 className="text-xl font-bold text-yellow-400 mt-5 mb-3">Opening Hours</h3>
          <p className="text-lg font-semibold text-gray-200">Mon - Fri: 9:00 AM - 10:00 PM</p>
          <p className="text-lg font-semibold text-gray-200">Sat - Sun: 10:00 AM - 11:00 PM</p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-xl font-bold text-yellow-400 mb-3">Quick Links</h3>
          <ul className="space-y-3">
            {["Menu", "About", "Contact"].map((link, index) => (
              <li key={index} className="relative group w-fit">
                <a
                  href={`/${link.toLowerCase()}`}
                  className="px-3 py-1 rounded-md font-semibold text-lg transition-all duration-300 
                  bg-gradient-to-r from-transparent to-transparent 
                  group-hover:from-yellow-400 group-hover:to-red-500 group-hover:text-black 
                  shadow-md group-hover:shadow-yellow-500/40"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Events & Offers + Social Media */}
        <div>
          <h3 className="text-xl font-bold text-yellow-400 mb-3">Events & Offers</h3>
          <p className="text-lg font-semibold text-gray-200">🎉 Weekend Special Discounts</p>
          <p className="text-lg font-semibold text-gray-200">🍽️ Happy Hours: 5-7 PM</p>
          <p className="text-lg font-semibold text-gray-200">🎂 Free Cake on Birthdays</p>

          <h3 className="text-xl font-bold text-yellow-400 mt-5 mb-3">Follow Us</h3>
          <div className="flex space-x-5">
            {[FaFacebook, FaInstagram, FaTwitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="text-2xl text-gray-300 hover:text-yellow-400 transform hover:scale-125 transition duration-300"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-1 w-full bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-400"></div>

      {/* Footer Bottom Bar */}
      <div className="relative flex items-center justify-center px-6 py-4 text-gray-300 text-sm">
        <div className="text-center">
          <p className="text-lg font-medium">{slogans[currentSlogan]}</p>
          <p className="mt-1 text-xs text-gray-400">
            Created & Crafted with ❤️ by <span className="text-yellow-400 font-semibold">Dhairya Shukla</span>
          </p>
        </div>

        {/* Button Container */}
        <div className="absolute right-6 flex space-x-3">
          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsAppClick}
            className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition transform hover:scale-110"
            title="Contact us on WhatsApp"
          >
            <FaWhatsapp size={22} />
          </button>
          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="bg-yellow-500 hover:bg-yellow-600 text-black p-3 rounded-full shadow-lg transition transform hover:scale-110"
            title="Back to Top"
          >
            <FaArrowUp size={22} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;