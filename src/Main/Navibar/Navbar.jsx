import { useContext } from 'react'
import { Link, useNavigate } from 'react-router'
import { AuthContext } from '../../Authcontext'
import './Navbar.css'

const meta = 'hidden md:block text-[13px] leading-5 text-white/60'
const focusRing =
  'rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d0ff00]'

function Navbar({ isMenuOpen, onMenuToggle }) {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="nav font-sans">
      <Link
        to="/"
        className={`text-xl leading-none font-semibold ${focusRing}`}
      >
        AIMANIA
      </Link>

      <div className={meta}>AI automation specialists</div>

      {user ? (
        <button
          type="button"
          onClick={handleLogout}
          className={`${meta} cursor-pointer transition-colors duration-150 hover:text-white ${focusRing}`}
        >
          Sign out
        </button>
      ) : (
        <Link
          to="/login"
          className={`${meta} transition-colors duration-150 hover:text-white ${focusRing}`}
        >
          Register
        </Link>
      )}

      <div className={meta}>Studio Sinners</div>

      <button
        type="button"
        onClick={onMenuToggle}
        aria-expanded={isMenuOpen}
        aria-controls="site-menu"
        className={`flex items-center gap-2 cursor-pointer ${focusRing}`}
      >
        <span className="text-sm font-medium">{isMenuOpen ? 'Close' : 'Menu'}</span>
        <span className="w-6 h-4 flex flex-col justify-between" aria-hidden="true">
          <span className="w-full h-0.5 bg-white"></span>
          <span className="w-full h-0.5 bg-white"></span>
        </span>
      </button>
    </div>
  )
}

export default Navbar