import './Header.css'
import logo from '../../assets/logo.jpg';
import { CiSearch } from "react-icons/ci";
import { HiUser } from "react-icons/hi2";
import { NavLink, useNavigate } from 'react-router-dom';
import { CiMenuFries } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { useState } from 'react';
import { useContext } from "react"
import { MyContext } from '../../App';

function Header(){

    const navigate = useNavigate()


    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { setSearch,search } = useContext(MyContext);

    const toggleMenu = () => setIsMenuOpen(prev => !prev);
    const closeMenu = () => setIsMenuOpen(false);

    const handleKeyDown = (e) => {
        if(e.key === "Enter"){
            navigate('/searchresults')
            closeMenu()
        }
    }

    return(
        <header>
            <nav className='header'>
                <div className='left_header_section'>
                    <img className='logo_img' src={logo} alt="logo" />
                    <strong>Yum<span>Book</span></strong>
                </div>

                {/* navigation - will be shown/hidden on small screens */}
                <div className={`middle_header_section ${isMenuOpen ? 'open' : ''}`}>
                    <div className="mobile-search">
                        <div className="inputDiv">
                            <input 
                                type="text"
                                placeholder='Search recipes...' 
                                className='input'
                                onChange={(e)=>setSearch(e.target.value)}
                                onKeyDown={handleKeyDown}
                                value={search}
                            />
                            <CiSearch className='search_icon'/>
                        </div>
                    </div>
                    <NavLink to='/' onClick={closeMenu}><li>Home</li></NavLink>
                    <NavLink to='about' onClick={closeMenu}><li>About</li></NavLink>
                    <NavLink to='allreceipes' onClick={closeMenu}><li>Receipes</li></NavLink>
                    <NavLink to='favourites' onClick={closeMenu}><li>Favourite</li></NavLink>
                </div>

                <div className='right_header_section'>
                    <div className="inputDiv">
                        <input 
                            type="text"
                            placeholder='Search...' 
                            className='input'
                            onChange={(e)=>setSearch(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <CiSearch className='search_icon'/>
                    </div>
                    <div className='contact_me'>
                        <HiUser className='contact_icon' size={18}/>
                    </div>

                    <button className='menu-button' onClick={toggleMenu} aria-expanded={isMenuOpen} aria-label="Toggle menu">
                        {isMenuOpen ? <IoMdClose size={22} /> : <CiMenuFries size={22} />}
                    </button>
                </div>
            </nav>
        </header>
    )
}

export default Header