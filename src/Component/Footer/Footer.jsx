import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../Authcontext";

const link =
  "rounded-sm text-[#a1a1a6] transition-colors duration-150 hover:text-[#ededed] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d0ff00]";
const heading = "text-sm font-medium text-[#ededed]";

const Footer = () => {
  const { user, theme, setTheme } = useContext(AuthContext);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <footer className="w-full bg-[#0f0f10] font-sans text-[#ededed] border-t border-white/[0.08] pt-20 pb-10">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-16 lg:px-24">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-xl leading-none font-semibold">AIMANIA</h2>
            <p className="max-w-xs text-sm leading-5 text-[#a1a1a6]">
              A marketplace for AI models. Browse them, publish your own and
              integrate them into your projects.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className={heading}>Navigation</h4>
            <nav className="flex flex-col gap-3 text-sm">
              <Link to="/" className={link}>Home</Link>
              <Link to="/MODEL" className={link}>Models</Link>
              <Link to="/about" className={link}>About</Link>
              <Link to="/docs" className={link}>Docs</Link>
            </nav>
          </div>

          {/* Account */}
          <div className="space-y-4">
            <h4 className={heading}>Account</h4>
            <nav className="flex flex-col gap-3 text-sm">
              {user ? (
                <>
                  <Link to="/Profile" className={link}>Profile</Link>
                  <Link to="/Publish" className={link}>Publish a model</Link>
                  <Link to="/settings" className={link}>Settings</Link>
                </>
              ) : (
                <Link to="/login" className={link}>Log in</Link>
              )}
            </nav>
          </div>

          {/* Appearance */}
          <div className="space-y-4">
            <h4 className={heading}>Appearance</h4>
            <button
              type="button"
              onClick={toggleTheme}
              className="h-9 px-4 rounded-lg bg-white/[0.06] border border-white/[0.08] text-sm text-[#ededed] transition-colors duration-150 hover:bg-white/10 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d0ff00]"
            >
              {theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="w-full border-t border-white/[0.08] pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[13px] leading-5 text-[#85858b]">
          <div className="flex gap-8">
            <Link to="/Privacy" className="rounded-sm transition-colors duration-150 hover:text-[#ededed] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d0ff00]">
              Privacy
            </Link>
            <Link to="/Terms" className="rounded-sm transition-colors duration-150 hover:text-[#ededed] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d0ff00]">
              Terms
            </Link>
          </div>

          <div>© {new Date().getFullYear()} STUDIO SINNERS PRESNTING</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;