import { useContext, useEffect, useState } from "react";
import { NavLink, Link } from "react-router";
import Allmenu from "../Allmenu/Allmenu";
import { AuthContext } from "../../../Authcontext";

const focusInset =
  "outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#d0ff00]";

const sectionLabel = "px-3 mb-2 text-[13px] leading-5 text-[#85858b]";

const Sidebar = () => {
  const { logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);

  // Close the mobile drawer with Escape.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  // Close the drawer after following a link.
  const handleNavClick = (e) => {
    if (e.target.closest("a")) setIsOpen(false);
  };

  return (
    <>
      {/* Mobile header */}
      <div className="md:hidden sticky top-0 z-50 h-14 flex items-center justify-between px-4 bg-[#0f0f10] border-b border-white/[0.08] font-sans">
        <Link
          to="/"
          className={`rounded-sm text-lg leading-none font-semibold text-[#ededed] ${focusInset}`}
        >
          AIMANIA
        </Link>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="dashboard-nav"
          className={`h-9 px-3 rounded-lg bg-white/[0.06] border border-white/[0.08] text-sm text-[#ededed] transition-colors duration-150 hover:bg-white/10 ${focusInset}`}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      <aside
        id="dashboard-nav"
        className={`fixed left-0 top-14 z-40 w-64 h-[calc(100dvh-3.5rem)] flex flex-col bg-[#0f0f10] border-r border-white/[0.08] font-sans
          transition-[transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none
          md:sticky md:top-0 md:h-screen md:translate-x-0 md:visible
          ${isOpen ? "translate-x-0 visible" : "-translate-x-full invisible"}`}
      >
        {/* Brand (desktop only, the mobile header carries it) */}
        <div className="hidden md:block px-6 py-5 border-b border-white/[0.08]">
          <Link to="/" className={`block rounded-sm ${focusInset}`}>
            <span className="block text-xl leading-none font-semibold text-[#ededed]">AIMANIA</span>
            <span className="block mt-2 text-[13px] leading-5 text-[#85858b]">Dashboard</span>
          </Link>
        </div>

        {/* Navigation */}
        <div
          className="flex-grow overflow-y-auto px-3 py-6 custom-scrollbar space-y-6"
          onClick={handleNavClick}
        >
          <div>
            <p className={sectionLabel}>Manage</p>
            <div className="flex flex-col gap-0.5">
              <Allmenu />
            </div>
          </div>

          <div>
            <p className={sectionLabel}>Account</p>
            <NavLink
              to="/Dashboard/profile"
              className={({ isActive }) =>
                `flex items-center h-9 px-3 rounded-lg text-sm transition-colors duration-150 ${focusInset} ${isActive
                  ? "bg-white/[0.06] text-[#ededed]"
                  : "text-[#a1a1a6] hover:text-[#ededed] hover:bg-white/[0.04]"
                }`
              }
            >
              Profile
            </NavLink>
          </div>
        </div>

        {/* Footer actions */}
        <div className="border-t border-white/[0.08] p-3 space-y-1">
          <Link
            to="/"
            className={`flex items-center h-9 px-3 rounded-lg text-sm text-[#a1a1a6] transition-colors duration-150 hover:text-[#ededed] hover:bg-white/[0.04] ${focusInset}`}
          >
            Back to site
          </Link>

          <button
            type="button"
            onClick={() => logout()}
            className={`flex items-center w-full h-9 px-3 rounded-lg text-sm text-[#a1a1a6] transition-colors duration-150 hover:text-[#ededed] hover:bg-white/[0.04] ${focusInset}`}
          >
            Log out
          </button>
        </div>
      </aside>

      {/* Mobile backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-30 bg-black/60 md:hidden transition-opacity duration-300 motion-reduce:transition-none ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
      />
    </>
  );
};

export default Sidebar;