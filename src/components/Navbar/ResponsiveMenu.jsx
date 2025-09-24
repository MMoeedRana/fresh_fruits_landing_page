import React from "react";
import { motion, AnimatePresence } from "framer-motion";

// Make sure NavbarMenu is imported or defined here
const NavbarMenu = [
  { id: 1, title: "Home", link: "#hero" },
  { id: 2, title: "About", link: "#about" },
  { id: 3, title: "Shop", link: "#menus" },
  { id: 4, title: "Contact", link: "#contact" },
];

const ResponsiveMenu = ({ open }) => {
  return (
    <AnimatePresence mode="wait">
      {
        open && (
          <motion.div 
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.3 }}
          className="absolute top-20 left-0 w-full h-screen z-20">
            <div className="text-xl font-semibold uppercase bg-primary text-white py-10 m-6 rounded-3xl">
              <ul className="flex flex-col items-center gap-10">
                {/* <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li>Contact</li> */}
                {NavbarMenu.map((menu) => (
              <button
                key={menu.id}
                onClick={() => {
                  const section = document.getElementById(
                    menu.link.replace("#", "")
                  );
                  if (section)
                    section.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  setOpen(false); // close mobile menu
                }}
                className="hover:text-gray-300 transition-colors text-xl"
              >
                {menu.title}
              </button>
            ))}
              </ul>
            </div>
          </motion.div>
        )
      }
    </AnimatePresence>
  );
};

export default ResponsiveMenu;
