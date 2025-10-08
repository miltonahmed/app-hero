import { IoClose } from "react-icons/io5";
import { NavLink } from "react-router";
import { navItems } from "./NavItems";

const Responsive = ({ showBars, setShowBars }) => {
  
  return (
    <div
      className={`min-w-[320px] h-full bg-black/70  px-6 py-18 fixed top-0 right-0 z-50 lg:hidden transition-all duration-300 ${
        showBars ? 'translate-x-0' : 'translate-x-full'
      }
      `}
    >
      {/* close icons  */}

      <IoClose
        onClick={() => setShowBars(false)}
        className="text-3xl text-white absolute left-5 top-5 cursor-pointer "
      />

      {/* Menu  */}
      <ul className="flex flex-col gap-y-5">
        {navItems.map(item => (
          <li key={item.id}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? // ✅ Active State
                    'relative text-base font-semibold leading-5 capitalize bg-[linear-gradient(var(--primary-gradient))] bg-clip-text text-transparent after:content-[""] after:absolute after:bottom-[-5px] after:left-0 after:w-full after:h-[2px] after:bg-[linear-gradient(var(--primary-gradient))] after:rounded-full after:scale-x-100 after:transition-transform after:duration-300'
                  : // Default (inactive) State
                    'relative text-base font-medium leading-5 capitalize text-white hover:text-secondary transition-colors duration-300 after:content-[""] after:absolute after:bottom-[-5px] after:left-0 after:w-full after:h-[2px] after:bg-[linear-gradient(var(--primary-gradient))] after:rounded-full after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100'
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Responsive