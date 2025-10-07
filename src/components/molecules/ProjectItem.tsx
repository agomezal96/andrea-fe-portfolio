interface ProjectItemProps {
    img: string;
    alt: string
    title: string;
    description: string;
    linkTo: string;
}

export default function ProjectItem({img, title, alt, description, linkTo}: ProjectItemProps) {
    return (
    <article className="flex flex-col rounded-xl p-4 shadow-sm">
        <img src={img} alt={alt} className="w-full h-full object-cover" />
        <h2 className="mt-2 text-custom-gray-900 text-lg font-semibold">{title}</h2>
        <p className="text-custom-gray-700 text-md">{description}</p>
    </article>
    )
}