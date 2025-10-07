import avatar from '../../assets/img/AndreaGomez.png';

export default function Avatar() {
  return (
    <img
      src={avatar}
      alt="avatar"
      className="mx-auto rounded-full w-32 h-32 md:w-40 md:h-40 lg:w-56 lg:h-56 object-cover border-2 border-brand-500"
    />
  );
}
