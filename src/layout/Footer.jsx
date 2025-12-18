import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebook,
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { HiMail } from "react-icons/hi";

const FooterComponent = () => {
  const socialLinks = [
    { name: "GitHub", href: "https://github.com/AhmedMohamedTaha2", icon: <FaGithub /> },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/ahmed-mohamed-taha-5a4b49222/", icon: <FaLinkedin /> },
    { name: "Twitter", href: "https://x.com/tech_geek12", icon: <FaTwitter /> },
    { name: "Facebook", href: "https://www.facebook.com/AhmedAboelsnoonII?locale=ar_AR", icon: <FaFacebook /> },
    { name: "WhatsApp", href: "https://wa.me/201155115099", icon: <FaWhatsapp /> },
    { name: "Email", href: "mailto:ahmedaboelsnoon.12@gmail.com", icon: <HiMail /> },
  ];

  const quickLinks = ["Home", "Search", "About", "Contact"];

  return (
    <footer className="bg-black text-white border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          
          {/* Section 1: Brand & Bio */}
          <div className="text-center md:text-left">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-2xl font-black tracking-tighter text-sky-400"
            >
              film<span className="text-white">O</span>
            </motion.div>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Developed by <span className="text-white font-medium">Ahmed Mohamed Taha</span>. 
              A specialized platform for discovering and exploring the world of cinema.
            </p>
          </div>

          {/* Section 2: Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {quickLinks.map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ y: -2, color: "#38bdf8" }}
                className="text-sm font-medium text-gray-400 transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* Section 3: Social Icons */}
          <div className="flex justify-center md:justify-end gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="bg-slate-900 p-2.5 rounded-lg text-gray-400 hover:text-sky-400 hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all border border-slate-800"
              >
                <span className="text-xl">{social.icon}</span>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 uppercase tracking-widest">
            © {new Date().getFullYear()} All Rights Reserved
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterComponent;