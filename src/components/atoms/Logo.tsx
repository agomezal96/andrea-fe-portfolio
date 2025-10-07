import { Link } from 'react-router';

export default function Logo() {
  return (
    <h2 className="text-brand-600 font-jakarta text-2xl md:text-3xl ">
      <Link to="/">Andrea Gómez Álvarez</Link>
    </h2>
  );
}
