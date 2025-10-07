import { PiArrowSquareOutLight } from 'react-icons/pi';
import { NavLink } from 'react-router';
import { twMerge } from 'tailwind-merge';

interface MenuProps {
  className?: string;
}

export default function Menu({ className }: MenuProps) {
  const classes = twMerge('text-custom-gray-800', className);

  return (
    <nav className={classes}>
      <ul className="flex gap-4">
        <li>
          <NavLink
            className={({ isActive }) =>
              isActive ? 'text-brand-500' : 'text-custom-gray-800'
            }
            to="/"
          >
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              isActive ? 'text-brand-500' : 'text-custom-gray-800'
            }
            to="/projects"
          >
            Proyectos
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              isActive ? 'text-brand-500' : 'text-custom-gray-800'
            }
            to="/about"
          >
            Sobre mí
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              isActive ? 'text-brand-500' : 'text-custom-gray-800'
            }
            to="/contact"
          >
            Contacto
          </NavLink>
        </li>
        <li>
          <NavLink className="flex" to="#">
            CV {<PiArrowSquareOutLight size={12} />}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
