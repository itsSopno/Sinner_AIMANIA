import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import './Menu.css'

const EASE = 'expo.out'

const clipPath = {
  init: 'inset(0% 0% 0% 0%)',
  bottom: 'inset(100% 0% 0% 0%)',
  top: 'inset(0% 0% 100% 0%)',
}

const menuPages = [
  { name: 'HOME', path: '/' },
  { name: 'MODELS', path: '/MODEL' },
  { name: 'DASHBOARD', path: '/Dashboard' },
  { name: 'ABOUT', path: '/About' },
]

// Add the real profile URLs here. Entries without an href render as plain text.
const socials = [
  { name: 'Instagram', href: '' },
  { name: 'Linkedin', href: '' },
  { name: 'Twitter', href: '' },
  { name: 'Facebook', href: '' },
]

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Menu({ isMenuOpen, onMenuClose }) {
  const menuRef = useRef(null)
  const pagesRef = useRef([])
  const infoRef = useRef([])
  const titleRef = useRef([])
  const mediaRef = useRef(null)
  const tlMenuRef = useRef(null)
  const isFirstRender = useRef(true)

  const handleLinkClick = () => {
    if (onMenuClose) onMenuClose()
  }

  useEffect(() => {
    const d = reduceMotion() ? 0.01 : 0.6

    gsap.set(menuRef.current, { pointerEvents: 'none', clipPath: clipPath.bottom })
    gsap.set(pagesRef.current, { yPercent: 100, autoAlpha: 0 })
    gsap.set(infoRef.current, { yPercent: 100, autoAlpha: 0 })
    gsap.set(titleRef.current, { yPercent: 100, autoAlpha: 0 })
    gsap.set(mediaRef.current, { clipPath: clipPath.top })

    tlMenuRef.current = gsap.timeline({
      paused: true,
      defaults: { duration: d, ease: EASE },
    })

    tlMenuRef.current
      .to(titleRef.current, { yPercent: 0, autoAlpha: 1, stagger: 0.03 }, 0)
      .to(pagesRef.current, { yPercent: 0, autoAlpha: 1, stagger: 0.04 }, 0.12)
      .to(infoRef.current, { yPercent: 0, autoAlpha: 1, stagger: 0.04 }, 0.12)
      .to(mediaRef.current, { clipPath: clipPath.init }, 0)

    return () => {
      tlMenuRef.current?.kill()
    }
  }, [])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      menuRef.current.inert = true
      return
    }

    const slow = reduceMotion() ? 0.01 : 0.6
    const fast = reduceMotion() ? 0.01 : 0.5

    if (isMenuOpen) {
      menuRef.current.inert = false
      gsap.to(menuRef.current, {
        duration: slow,
        pointerEvents: 'auto',
        clipPath: clipPath.init,
        ease: EASE,
      })
      tlMenuRef.current.play()
    } else {
      menuRef.current.inert = true
      gsap.to(menuRef.current, {
        duration: fast,
        clipPath: clipPath.top,
        ease: EASE,
        onComplete: () => {
          gsap.set(menuRef.current, { pointerEvents: 'none', clipPath: clipPath.bottom })
        },
      })
      tlMenuRef.current.timeScale(1.5).reverse()
    }
  }, [isMenuOpen])

  return (
    <div className="menu humane-font" id="site-menu" ref={menuRef}>
      <div className="menu_wrapper">
        <div className="menu_row1">
          <div className="menu_row">
            <div className="menu_row_pages humane-font">
              {menuPages.map((page, i) => (
                <Link
                  to={page.path}
                  key={page.name}
                  onClick={handleLinkClick}
                  className="group outline-none transition-colors duration-150 hover:bg-[#d0ff00] focus-visible:bg-[#d0ff00]"
                >
                  <h2
                    className="transition-colors duration-150 group-hover:text-black group-focus-visible:text-black"
                    ref={(el) => (pagesRef.current[i] = el)}
                  >
                    {page.name}
                  </h2>
                </Link>
              ))}
            </div>
          </div>

          <div className="menu_row_info">
            <div className="menu_row_info_social">
              {socials.map((social, i) => (
                <span key={social.name} ref={(el) => (infoRef.current[i] = el)}>
                  {social.href ? (
                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                      {social.name}
                    </a>
                  ) : (
                    social.name
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="menu_row">
          {/* Media slot. Drop an <img> or <video> from your own assets in here. */}
          <div className="menu_row_media" ref={mediaRef}></div>

          <div className="menu_row_title" aria-label="AI-VERSE">
            {['A', 'I', '-', 'V', 'E', 'R', 'S', 'E'].map((letter, i) => (
              <h1 key={i} aria-hidden="true" ref={(el) => (titleRef.current[i] = el)}>
                {letter}
              </h1>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Menu