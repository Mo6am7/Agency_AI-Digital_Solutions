import assets from "../../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black border-t border-gray-200 dark:border-gray-800 pt-16 sm:pt-20 mt-20 sm:mt-40 px-4 sm:px-12 lg:px-24 xl:px-40 text-white">
      <div className="flex justify-between items-start max-lg:flex-col gap-10 mb-12">
        {/* Left Section */}
        <div className="max-w-sm">
          <img src={assets.logo_dark} className="w-32 sm:w-44 mb-6" alt="Logo" />
          <p className="text-gray-400 text-sm leading-relaxed">
            From strategy to execution, we craft digital solutions that move your business forward. Let's build something great together.
          </p>
        </div>

        {/* Right Section - Quick Links & Newsletter */}
        <div className="flex flex-wrap gap-10 lg:gap-16 max-sm:flex-col">
          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a className="text-gray-400 hover:text-pink-500 transition-colors text-sm" href="#hero">
                  Home
                </a>
              </li>
              <li>
                <a className="text-gray-400 hover:text-pink-500 transition-colors text-sm" href="#services">
                  Services
                </a>
              </li>
              <li>
                <a className="text-gray-400 hover:text-pink-500 transition-colors text-sm" href="#our-work">
                  Our Work
                </a>
              </li>
              <li>
                <a className="text-gray-400 hover:text-pink-500 transition-colors text-sm" href="#contact-us">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Contact</h3>
            <ul className="flex flex-col gap-3">
              <li className="text-gray-400 text-sm">hello@agencyai.com</li>
              <li className="text-gray-400 text-sm">+1 (234) 567-890</li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="max-w-xs">
            <h3 className="font-semibold text-lg mb-4 text-white">Subscribe to our newsletter</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              The latest news, articles, and resources, sent to your inbox weekly.
            </p>
            <div className="flex gap-2 text-sm">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 outline-none rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-pink-500 transition-colors"
              />
              <button className="bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg px-6 hover:scale-105 transition-all duration-300 font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bottom */}
      <div className="border-t border-gray-800 py-6 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Agency AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
