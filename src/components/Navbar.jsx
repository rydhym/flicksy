import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  TicketPlus,
  X as XIcon
} from 'lucide-react'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { user } = useUser()
  const { openSignIn } = useClerk()
  const navigate = useNavigate()

  const closeMenu = () => {
    scrollTo(0, 0)
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-black/80 backdrop-blur">
      <div className="flex items-center justify-between px-6 md:px-36 py-5">

        {/* Logo */}
        <Link to="/" className="max-md:flex-1" onClick={closeMenu}>
          <img src={assets.logo} alt="logo" className="w-36 h-auto" />
        </Link>

        {/* Desktop + Mobile Menu */}
        <div
          className={`
            max-md:absolute max-md:top-0 max-md:left-0 max-md:h-screen
            max-md:flex max-md:flex-col max-md:items-center max-md:justify-center
            md:flex md:flex-row md:items-center
            gap-8 text-lg font-medium
            bg-black/90 md:bg-transparent
            transition-all duration-300
            ${isOpen ? 'max-md:w-full' : 'max-md:w-0 max-md:overflow-hidden'}
          `}
        >
          {/* Close icon (mobile) */}
          <XIcon
            className="md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer"
            onClick={() => setIsOpen(false)}
          />

          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/movies" onClick={closeMenu}>Movies</Link>
          <Link to="/" onClick={closeMenu}>Theaters</Link>
          <Link to="/" onClick={closeMenu}>Releases</Link>

          {/* ✅ FIXED: correct route casing */}
          <Link to="/favorite" onClick={closeMenu}>Favorites</Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          <SearchIcon className="hidden md:block w-6 h-6 cursor-pointer" />

          {!user ? (
            <button
              onClick={openSignIn}
              className="px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium"
            >
              Login
            </button>
          ) : (
            <UserButton>
              <UserButton.MenuItems>
                <UserButton.Action
                  label="My Bookings"
                  labelIcon={<TicketPlus width={15} />}
                  onClick={() => navigate('/my-bookings')} // ✅ FIXED typo
                />
              </UserButton.MenuItems>
            </UserButton>
          )}
        </div>

        {/* Mobile menu icon */}
        <MenuIcon
          className="md:hidden w-8 h-8 cursor-pointer ml-4"
          onClick={() => setIsOpen(true)}
        />
      </div>
    </nav>
  )
}

export default Navbar
