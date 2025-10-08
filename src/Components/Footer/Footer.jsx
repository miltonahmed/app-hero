import { FaFacebookF, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router";
import logo from "../../assets/logo.png"; // change to your actual logo path
const Footer = () => {
  return (
    <footer className="bg-[#001931] text-white py-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          {/* Logo & Brand */}
          <div className="flex items-center gap-2">
            <img src={logo} alt="HERO.IO logo" className="w-8 h-8" />
            <span className="font-semibold text-lg">HERO.IO</span>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center sm:items-end gap-2">
            <p className="text-xl text-white">Social Links</p>
            <div className="flex gap-4">
              <Link
                to="/"
                target="_blank"
                className="hover:text-blue-400 transition-colors"
              >
                <FaXTwitter className="text-lg" />
              </Link>
              <Link
                to="/"
                target="_blank"
                className="hover:text-blue-400 transition-colors"
              >
                <FaLinkedin className="text-lg" />
              </Link>

              <Link
                to="/"
                target="_blank"
                className="hover:text-blue-400 transition-colors"
              >
                <FaFacebookF className="text-lg" />
              </Link>
            </div>
          </div>
        </div>

        {/* Divider line */}
        <div className="border-t border-white/20 mt-6 pt-6">
          <p className="text-center text-base text-[#FAFAFA]">
            Copyright © {new Date().getFullYear()} - All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer




