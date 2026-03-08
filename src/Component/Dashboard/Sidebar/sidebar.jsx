import React, { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink, Link } from "react-router";
import Allmenu from "../Allmenu/Allmenu";
import { AuthContext } from "../../../Authcontext";

const Sidebar = () => {
  const { logout } = useContext(AuthContext);
  const [isActive, setIsActive] = useState(false);

  return (
    <>
      {/* 1. Mobile Terminal Header */}
      <div className="md:hidden flex items-center justify-between px-6 py-5 bg-[#080808] border-b border-white/10 sticky top-0 z-50 font-sans">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-[#d0ff00]" />
          <span className="text-white font-black tracking-tighter text-sm uppercase">AI MANIA_</span>
        </div>
        <button
          onClick={() => setIsActive(!isActive)}
          className="text-[9px] font-black tracking-[0.2em] uppercase text-[#d0ff00] border border-[#d0ff00]/40 px-4 py-2 hover:bg-[#d0ff00] hover:text-black transition-all"
        >
          {isActive ? "[ Close ]" : "[ Menu ]"}
        </button>
      </div>

      <AnimatePresence>
        {(isActive || window.innerWidth > 768) && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="fixed left-0 top-0 z-40 w-72 h-screen bg-[#080808] border-r border-white/10 flex flex-col md:sticky"
          >
            {/* 2. Brand Section: Industrial Style */}
            <div className="h-32 flex flex-col justify-center px-8 border-b border-white/5 bg-white/[0.01]">
              <Link to="/" className="group">
                <h1 className="text-2xl font-black text-white tracking-tighter uppercase leading-none">
                  AI<span className="text-[#d0ff00] italic">MANIA®</span>
                </h1>
                <p className="text-[8px] font-mono text-gray-600 mt-2 tracking-[0.4em] uppercase">
                  Admin Terminal v2.0
                </p>
              </Link>
            </div>

            {/* 3. Navigation: Technical Grid Look */}
            <div className="flex-grow overflow-y-auto px-4 py-8 custom-scrollbar space-y-12">

              {/* Category: Management */}
              <div>
                <div className="flex items-center gap-3 px-4 mb-6">
                  <span className="text-[9px] font-black text-gray-500 uppercase tracking-[0.4em]">Core Ops</span>
                  <div className="h-[1px] flex-grow bg-white/5" />
                </div>
                <div className="flex flex-col gap-1">
                  <Allmenu />
                </div>
              </div>

              {/* Category: Settings */}
              <div>
                <div className="flex items-center gap-3 px-4 mb-6">
                  <span className="text-[9px] font-black text-gray-500 uppercase tracking-[0.4em]">Identity</span>
                  <div className="h-[1px] flex-grow bg-white/5" />
                </div>
                <NavLink
                  to="/Dashboard/profile"
                  className={({ isActive }) => `
                    relative group flex items-center px-4 py-4 text-[10px] font-black tracking-[0.2em] uppercase transition-all
                    ${isActive ? 'text-[#d0ff00] bg-[#d0ff00]/5' : 'text-gray-500 hover:text-white hover:bg-white/[0.02]'}
                  `}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && <div className="absolute left-0 w-[2px] h-full bg-[#d0ff00]" />}
                      Profile Configuration_
                    </>
                  )}
                </NavLink>
              </div>

            </div>

            {/* 4. Footer Section: Destructive Actions */}
            <div className="mt-auto border-t border-white/10 p-4 space-y-2 bg-white/[0.01]">
              <Link
                to="/"
                className="flex items-center justify-between px-4 py-4 text-[9px] font-black tracking-widest text-gray-400 hover:text-[#d0ff00] border border-transparent hover:border-[#d0ff00]/20 transition-all uppercase"
              >
                Return to Network
                <span>↗</span>
              </Link>

              <button
                onClick={logout}
                className="w-full py-5 text-[10px] font-black tracking-[0.3em] uppercase bg-transparent hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 transition-all duration-300 group"
              >
                [ End Session ]
              </button>

              <div className="pt-2 text-center">
                <span className="text-[7px] font-mono text-gray-700 tracking-[0.5em] uppercase">Auth_Stable // Encrypted</span>
              </div>
            </div>

          </motion.aside>
        )}
      </AnimatePresence>

      {/* 5. Mobile Backdrop: Brutalist Blur */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsActive(false)}
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-30 md:hidden"
        />
      )}
    </>
  );
};

export default Sidebar;