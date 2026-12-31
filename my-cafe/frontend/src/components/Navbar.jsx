import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { useCart } from '../context/useCart.js'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()
  const { itemCount } = useCart()
  const closeMenu = () => setMenuOpen(false)

  function handleLogout() {
    logout()
    closeMenu()
    navigate('/')
  }

  return (
    <header className="!sticky !top-0 !z-20 !bg-[#f8f2e8]">
      <div className="!relative !w-full !h-[72px] !m-0 !bg-[#126e68] max-[900px]:!h-[68px] max-[900px]:!flex max-[900px]:!items-center max-[900px]:!justify-between max-[900px]:!px-5">
        <Link className="!hidden max-[900px]:!inline-flex max-[900px]:!items-center" to="/" aria-label="Mivora Café home" onClick={closeMenu}>
          <img className="!w-[105px] !h-[44px] !object-fill" src="/mivora-logo.png" alt="Mivora Café" />
        </Link>

        <nav className="!w-full !h-full max-[900px]:!static" aria-label="Main navigation">
          <ul id="main-menu" className={`!w-[min(1180px,calc(100%-40px))] !h-full !m-auto !grid !grid-cols-[repeat(2,minmax(0,1fr))_190px_repeat(2,minmax(0,1fr))_260px] !items-center !gap-0 !list-none !p-0 max-[900px]:!absolute max-[900px]:!top-full max-[900px]:!right-0 max-[900px]:!left-0 max-[900px]:!w-full max-[900px]:!h-auto max-[900px]:!grid-cols-1 max-[900px]:!px-5 max-[900px]:!py-2 max-[900px]:!pb-4 max-[900px]:!border-b-[3px] max-[900px]:!border-b-[#f2c84b] max-[900px]:!bg-[#126e68] ${menuOpen ? 'max-[900px]:!grid' : 'max-[900px]:!hidden'}`}>
            <li className="!flex !items-center !justify-center !justify-self-stretch max-[900px]:!w-full max-[900px]:!justify-start max-[900px]:!border-b max-[900px]:!border-b-[rgba(255,248,223,.16)]"><NavLink className="!text-[#fff8df] !text-[14px] !font-bold !tracking-[.08em] !uppercase !no-underline hover:!text-[#f2c84b]" to="/" end onClick={closeMenu}>Home</NavLink></li>
            <li className="!flex !items-center !justify-center !justify-self-stretch max-[900px]:!w-full max-[900px]:!justify-start max-[900px]:!border-b max-[900px]:!border-b-[rgba(255,248,223,.16)]"><a className="!text-[#fff8df] !text-[14px] !font-bold !tracking-[.08em] !uppercase !no-underline hover:!text-[#f2c84b]" href="/#our-story" onClick={closeMenu}>About</a></li>
            <li className="!relative !z-[2] !self-stretch max-[900px]:!hidden">
              <Link className="!absolute !top-[9px] !left-1/2 !w-[178px] !min-h-[78px] !flex !items-center !justify-center !px-[18px] !py-[11px] !border-[3px] !border-[#70283e] !rounded-[45%_45%_38%_38%] !bg-[#f8f2e8] !shadow-[0_5px_0_rgba(73,49,39,.15)] !-translate-x-1/2" to="/" aria-label="Mivora Café home" onClick={closeMenu}>
                <img className="!w-full !h-full !object-fill" src="/mivora-logo.png" alt="Mivora Café" />
              </Link>
            </li>
            <li className="!flex !items-center !justify-center !justify-self-stretch max-[900px]:!w-full max-[900px]:!justify-start max-[900px]:!border-b max-[900px]:!border-b-[rgba(255,248,223,.16)]"><a className="!text-[#fff8df] !text-[14px] !font-bold !tracking-[.08em] !uppercase !no-underline hover:!text-[#f2c84b]" href="/#contact" onClick={closeMenu}>Contact</a></li>
            <li className="!flex !items-center !justify-center !justify-self-stretch max-[900px]:!w-full max-[900px]:!justify-start max-[900px]:!border-b max-[900px]:!border-b-[rgba(255,248,223,.16)]"><a className="!text-[#fff8df] !text-[14px] !font-bold !tracking-[.08em] !uppercase !no-underline hover:!text-[#f2c84b]" href="/#our-story" onClick={closeMenu}>Stories</a></li>
            <li className="!flex !items-center !justify-center !min-w-[260px] !justify-end max-[900px]:!w-full max-[900px]:!min-w-0 max-[900px]:!justify-start">
              <div className="!w-full !flex !items-center !justify-end !gap-[18px] !flex-nowrap max-[900px]:!justify-start max-[900px]:!p-[10px_4px]">
                {isAuthenticated ? (
                  <>
                    <span className="!max-w-[120px] !overflow-hidden !text-[#fff8df] !text-[12px] !font-bold !text-ellipsis !whitespace-nowrap" title={user?.email}>{user?.name ?? 'Account'}</span>
                    <button className="!px-[8px] !py-[6px] !border !border-[#f2c84b] !text-[#f2c84b] !text-[11px] !bg-transparent !cursor-pointer hover:!text-[#126e68] hover:!bg-[#f2c84b]" type="button" onClick={handleLogout}>Log out</button>
                  </>
                ) : (
                  <>
                    <Link className="!text-[#fff8df] !text-[12px] !font-bold !no-underline" to="/login" onClick={closeMenu}>Log in</Link>
                    <Link className="!px-[8px] !py-[6px] !border !border-[#f2c84b] !text-[#f2c84b] !text-[11px] !bg-transparent !no-underline hover:!text-[#126e68] hover:!bg-[#f2c84b]" to="/register" onClick={closeMenu}>Sign up</Link>
                  </>
                )}
                <Link className="!relative !inline-flex !w-[25px] !h-[25px] !items-center !justify-center !text-[#fff8df] !no-underline" to="/cart" aria-label={`Cart with ${itemCount} items`} onClick={closeMenu}>
                  <svg className="!w-[20px] !h-[20px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 8h14l1 13H4L5 8Z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  {itemCount > 0 && <span className="!absolute !-top-[5px] !-right-[7px] !min-w-[17px] !h-[17px] !grid !place-items-center !rounded-full !text-[#fffdf8] !bg-[#ef6823] !text-[9px] !font-bold">{itemCount}</span>}
                </Link>
              </div>
            </li>
          </ul>
        </nav>

        <button
          className="!hidden !w-[38px] !h-[38px] !p-[8px] !border !border-[rgba(255,248,223,.55)] !rounded-full !bg-transparent !cursor-pointer max-[900px]:!block"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="!block !h-px !my-[5px] !bg-[#fff8df]" />
          <span className="!block !h-px !my-[5px] !bg-[#fff8df]" />
        </button>
      </div>
    </header>
  )
}

export default Navbar
