interface TagProps {
  text: string;
}

export default function Tag({ text }: TagProps) {
  return <span className="px-4 py-2 bg-brand-100 text-md text-brand-500 rounded-full md:text-lg">{text}</span>;
}
