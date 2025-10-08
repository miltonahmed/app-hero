import { useState } from 'react';
import { FaBars, FaGithub } from 'react-icons/fa';
import { Link, NavLink } from 'react-router';
import Logo from '../../assets/logo.png';
import Container from '../Common/Container';
import { navItems } from './NavItems';
import Responsive from './Responsive';
const Navbar = () => {
  const [showBars, setShowBars] = useState(false);
 
  
  
  return (
    <nav className="py-4 bg-white shadow">
      <Container>
        <div className=" flex justify-between items-center">
          {/* Logo  */}
          <Link to="/" className="flex items-center gap-2">
            <img src={Logo} className="w-10 h-10" />
            <span className="font-bold text-base">HERO.IO</span>
          </Link>

          <ul className="lg:flex justify-center gap-8 hidden">
            {navItems.map(item => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? // ✅ Active State
                        'relative text-base font-semibold leading-5 capitalize bg-[linear-gradient(var(--primary-gradient))] bg-clip-text text-transparent after:content-[""] after:absolute after:bottom-[-5px] after:left-0 after:w-full after:h-[2px] after:bg-[linear-gradient(var(--primary-gradient))] after:rounded-full after:scale-x-100 after:transition-transform after:duration-300'
                      : // Default (inactive) State
                        'relative text-base font-medium leading-5 capitalize text-black hover:text-secondary transition-colors duration-300 after:content-[""] after:absolute after:bottom-[-5px] after:left-0 after:w-full after:h-[2px] after:bg-[linear-gradient(var(--primary-gradient))] after:rounded-full after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100'
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* button  */}
          <Link
            to="https://github.com/miltonahmed"
            target="_blank"
            className="flex items-center gap-1 py-3 px-4 bg-[linear-gradient(var(--primary-gradient))] rounded-sm text-base text-white font-semibold"
          >
            <FaGithub className="text-xl" />
            <span>Contribute</span>
          </Link>
          {/* Bars icons  */}
          <FaBars
            onClick={() => setShowBars(true)}
            className="text-black text-2xl lg:hidden"
          />
        </div>
      </Container>
      <Responsive showBars={showBars} setShowBars={setShowBars} />
    </nav>
  );
}

export default Navbar