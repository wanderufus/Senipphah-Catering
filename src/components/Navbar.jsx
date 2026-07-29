import {Link} from 'react-router-dom'
import { List, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return(
       <nav className="flex items-center justify-between px-6 h-80px bg-(--color-primary) text-white">
            <div className="flex flex-col items-center leading-tight">
        <img
          src="/public/seni logo.png"
          alt="Senippah Logo"
          className="h-30 object-contain "
        />
        {/* <span className="uppercase font-bold text-sm tracking-wider">
          Senippah Catering
        </span> */}
      </div>
        <div className="hidden md:flex space-x-4" >
            <Link to="/" className="hover:text-(--color-accent) uppercase font-bold">Home</Link>
            <Link to="/services" className="hover:text-(--color-accent) uppercase font-bold">Services</Link>
            <Link to="/menu" className="hover:text-(--color-accent) uppercase font-bold">Menu</Link>
            <Link to="/contact" className="hover:text-(--color-accent) uppercase font-bold">Contact</Link>
            <Link to="/about" className="hover:text-(--color-accent) uppercase font-bold">About</Link>
            <Link to="/cart" className="hover:text-(--color-accent) uppercase font-bold">Cart</Link>
        </div>

        {/* Hamburger Menu */}
        <button
        className='md:hidden'
        onClick={() => { setIsOpen(!isOpen) }}
        >
        {isOpen ? <X size={26} /> : <List size={26} />}
        </button>

         {/* Mobile Menu */}
         {isOpen && (
        <div className='absolute top-20 left-0 w-full bg-(--color-accent)/60 text-(--color-secondary) flex flex-col items-center space-y-4 py-4 md:hidden'>
            <Link to="/" className="hover:text-(--color-primary) uppercase font-bold" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/services" className="hover:text-(--color-primary) uppercase font-bold" onClick={() => setIsOpen(false)}>Services</Link>
            <Link to="/menu" className="hover:text-(--color-primary) uppercase font-bold" onClick={() => setIsOpen(false)}>Menu</Link>
            <Link to="/contact" className="hover:text-(--color-primary) uppercase font-bold" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link to="/about" className="hover:text-(--color-primary) uppercase font-bold" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/cart" className="hover:text-(--color-primary) uppercase font-bold" onClick={() => setIsOpen(false)}>Cart</Link>
        </div>
      )}
       </nav>
    )
}

export default Navbar;