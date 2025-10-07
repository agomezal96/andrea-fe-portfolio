import { twMerge } from 'tailwind-merge';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'tertiary';
}

export default function Button({
  children,
  className,
  icon,
  variant = 'primary',
  ...rest
}: ButtonProps) {
  const buttonVariants = {
    primary: `
    inline-flex justify-center items-center gap-[0.5rem]
    text-custom-gray-900 font-semibold
    px-4 py-2
    rounded-xl
    shadow-sm
    bg-brand-500
    hover:bg-brand-300 hover:shadow-sm
    border border-transparent
    focus:bg-brand-300 focus:border-2 focus:border-brand-800
    focus-visible:border-2 focus-visible:border-brand-800
    select-none
  `,

    secondary: ``,

    tertiary: ``,
  };

  const classes = twMerge(buttonVariants[variant], className);

  return (
    <button className={classes} {...rest}>
      {children}
      {icon && <span className="text-custom-gray-900">{icon}</span>}
    </button>
  );
}
