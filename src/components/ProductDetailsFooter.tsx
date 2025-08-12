// Footer.jsx
import Image from "next/image";
import { FaFacebookF, FaXTwitter, FaInstagram, FaPinterestP, FaYoutube } from "react-icons/fa";
import { FiPhone, FiMail, FiLink, FiArrowUpRight } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Top Contact Row */}
      <div className="flex flex-col md:flex-row justify-between items-center px-6 py-6 border-b border-gray-800">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image fill src="/logo.png" alt="Logo" className="w-10 h-10" />
          <span className="font-bold text-lg">MONPICKO</span>
        </div>

        {/* Hotline */}
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <div className="bg-black border border-gray-700 rounded-full p-2">
            <FiPhone size={18} />
          </div>
          <div>
            <p className="text-sm text-gray-400">Hotline Order</p>
            <p className="font-bold">+1890 123 456</p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <div className="bg-black border border-gray-700 rounded-full p-2">
            <FiMail size={18} />
          </div>
          <div>
            <p className="text-sm text-gray-400">Email Us</p>
            <p className="font-bold">support@example.com</p>
          </div>
        </div>

        {/* Social */}
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <div className="bg-black border border-gray-700 rounded-full p-2">
            <FiLink size={18} />
          </div>
          <div>
            <p className="text-sm text-gray-400">Follow Us</p>
            <div className="flex gap-3 mt-1">
              <FaFacebookF className="hover:text-blue-500 cursor-pointer" />
              <FaXTwitter className="hover:text-gray-400 cursor-pointer" />
              <FaInstagram className="hover:text-pink-500 cursor-pointer" />
              <FaPinterestP className="hover:text-red-500 cursor-pointer" />
              <FaYoutube className="hover:text-red-600 cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter + Links */}
      <div className="flex flex-col md:flex-row px-6 py-10 gap-10">
        {/* Newsletter */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold">JOIN OUR NEWSLETTER</h2>
          <p className="text-gray-400 mt-2">
            Sign up for exclusive access to new products, discounts, events, and more!
          </p>
          <div className="mt-4 flex">
            <input
              type="email"
              placeholder="Enter your email..."
              className="p-3 rounded-l-full flex-1 text-black outline-none"
            />
            <button className="bg-blue-500 px-5 flex items-center gap-2 font-bold rounded-r-full hover:bg-blue-600 transition">
              SUBSCRIBE NOW
              <FiArrowUpRight />
            </button>
          </div>
        </div>

        {/* Links */}
        <div className="flex-1 grid grid-cols-3 gap-6">
          {/* About Company */}
          <div>
            <h3 className="font-bold mb-4">ABOUT COMPANY</h3>
            <ul className="space-y-2 text-gray-300">
              <li>About Us</li>
              <li>Careers</li>
              <li>News</li>
              <li>Feedback</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-bold mb-4">USEFUL LINKS</h3>
            <ul className="space-y-2 text-gray-300">
              <li>New Products</li>
              <li>Best Sellers</li>
              <li>Bundle & Save</li>
              <li>Online Gift Card</li>
              <li>Store Locator</li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold mb-4">CUSTOMER SERVICE</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Help Center</li>
              <li>My Account</li>
              <li>Track My Order</li>
              <li>Return Policy</li>
              <li>Become a Reseller</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
