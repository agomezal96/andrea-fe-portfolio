interface TagListProps {
    title: string;
    children: React.ReactNode;
}

export default function TagList({children, title }: TagListProps) {

  return (
    <article>
      <h2 className="text-custom-gray-800 text-xl font-semibold text-center">{title}</h2>
      <div className="flex flex-wrap justify-center gap-4 my-3">
        {children}
      </div>
    </article>
  );
}
