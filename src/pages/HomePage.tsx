import Avatar from '../components/atoms/Avatar';
import Tag from '../components/atoms/Tag';
// import ProjectItem from '../components/molecules/ProjectItem';
import TagList from '../components/molecules/TagList';

export default function HomePage() {
  return (
    <main>
      <section
        id="intro"
        className="grid grid-cols-1 gap-4 justify-center items-center border border-brand-900 my-4"
      >
        {/* <span className="text-md md:text-2xl text-custom-gray-800 text-center lg:text-3xl">
          ¡Hola! Soy Andrea
        </span> */}
        <p className="text-center text-lg md:text-xl text-custom-gray-800">
          Observo, escucho, analizo,
          <br />
          pienso, entiendo, aprendo,
          <br />
          entonces diseño... <br />
        </p>
        <p className="text-center text-lg text-custom-gray-800 font-semibold">
          ¡y desarrollo!
        </p>
        <Avatar />
        <h1 className="text-brand-500 text-lg text-center md:text-xl ">
          Junior Frontend Developer / UX designer
        </h1>
      </section>
      <section
        id="skills"
        className="grid md:grid-cols-2 gap-4 border border-brand-900 my-4"
      >
        <TagList title="Dev Skills">
          <Tag text="HTML" /> <Tag text="CSS" /> <Tag text="Tailwind CSS" />{' '}
          <Tag text="JavaScript" /> <Tag text="TypeScript" />{' '}
          <Tag text="React" />
        </TagList>
        <TagList title="Design Skills">
          <Tag text="Figma" /> <Tag text="UX research" />{' '}
          <Tag text="Wireframing" /> <Tag text="Métricas web" />{' '}
          <Tag text="UX writing" />{' '}
        </TagList>
      </section>
      <section id='projects' className='border border-brand-900 my-4'>
          <h2 className="text-custom-gray-800 text-xl font-semibold text-center">Proyectos UX</h2>
          <div className='flex align-center gap-2'>
            {/* <ProjectItem title='Titulo de prueba' description='prueba' img='/img/test.png' alt='prueba' /> */}
          </div>
      </section>
    </main>
  );
}
