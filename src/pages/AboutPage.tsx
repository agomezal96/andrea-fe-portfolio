import Avatar from '../components/atoms/Avatar';

export default function AboutPage() {
  return (
    <main className="text-custom-gray-800 grid grid-cols-1 gap-4 mb-2 md:mx-32 lg:mx-42">
      <h1 className="text-custom-gray-900 text-xl font-semibold">Sobre mí</h1>

      <section id="intro" className="grid grid-cols-1 gap-4 my-4 text-lg">
        <Avatar />
        <span className="text-custom-gray-800 text-xl font-semibold">
          ¡Hola!
        </span>
        <p>
          Soy Andrea Gómez Álvarez, desarrolladora web y UX designer junior.
        </p>
        <p>
          Recientemente he finalizado mi formación en un Bootcamp FullStack de
          JavaScript y tengo una formación de Máster Universitario en Diseño de
          Experiencia de Usuario, así como aprendizajes básicos de SEO. Además
          poseo unas bases científicas y una visión crítica y analítica basadas
          en mi formación en ciencias biológicas y experiencia laboral en la
          industria farmacéutica.
        </p>
        <p>
          Me siento particularmente atraída por el desarrollo de interfaces de
          usuario pues, además de aplicar mis conocimientos en HTML, CSS (y
          TailwindCSS), JavaScript, TypeScript y frameworks como React, puedo
          aportar mis conocimientos en diseño UX/UI. Por otro lado, domino
          herramientas de diseño como Figma, de control de versiones como Git y
          entiendo de bases de datos SQL para consultas y tareas básicas.
        </p>
        <p>
          Soy una persona proactiva, curiosa, metódica, exploradora y ávida por
          aprender, pero también soy exigente y reflexiva. Creo que el atributo
          en el que más destaco es en mi capacidad de organización, la
          disciplina y en el esfuerzo que invierto en lograr los objetivos.
        </p>
        <p>
          Actualmente me encuentro en búsqueda de un entorno dinámico y
          colaborativo en el que poder seguir aprendiendo y creciendo, como
          front-end developer y UX designer.
        </p>
      </section>
    </main>
  );
}
