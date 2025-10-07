import {
  PiArrowSquareOutLight,
  PiCodeBlockLight,
  PiEnvelopeLight,
  PiHouseLight,
  PiPersonArmsSpreadLight,
} from 'react-icons/pi';
import { NavLink } from 'react-router';

export default function Tabbar() {
  const baseLinkClasses = 'flex flex-col items-center';
  const activeLinkClasses = 'text-brand-500';
  const inactiveLinkClasses = 'text-custom-gray-800';

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-1 md:hidden text-xs border border-t-custom-gray-300 bg-custom-gray-100">
      <ul className="flex justify-between px-6 py-2 items-center text-custom-gray-800 text-center">
        <li>
          <NavLink
            className={({ isActive }) =>
              `${baseLinkClasses} ${
                isActive ? activeLinkClasses : inactiveLinkClasses
              }`
            }
            to="/"
          >
            {' '}
            {<PiHouseLight size={24} />}
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              `${baseLinkClasses} ${
                isActive ? activeLinkClasses : inactiveLinkClasses
              }`
            }
            to="/projects"
          >
            {' '}
            {<PiCodeBlockLight size={24}/>}Proyectos
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              `${baseLinkClasses} ${
                isActive ? activeLinkClasses : inactiveLinkClasses
              }`
            }
            to="/about"
          >
            {<PiPersonArmsSpreadLight size={24} />}Sobre mí
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              `${baseLinkClasses} ${
                isActive ? activeLinkClasses : inactiveLinkClasses
              }`
            }
            to="/contact"
          >
            {<PiEnvelopeLight size={24} />}Contacto
          </NavLink>
        </li>
        <li>
          <NavLink className={baseLinkClasses + inactiveLinkClasses} to="#">
            {<PiArrowSquareOutLight size={24} />}
            CV
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
