interface InputProps extends React.ButtonHTMLAttributes<HTMLInputElement> {
  label?: string;
  id?: string;
  placeholder?: string;
}

export default function Input({ label, id, placeholder, ...rest }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-custom-gray-800 text-sm" htmlFor={id}>
        {label}
      </label>
      <input
        {...rest}
        id={id}
        className="px-4 py-2 bg-custom-gray-100 border-1 border-custom-gray-400 rounded-xl focus:border-2 focus:border-brand-500 focus-visible:border-2 focus-visible-brand-500 outline-0"
        placeholder={placeholder}
      ></input>
    </div>
  );
}
