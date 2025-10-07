import Input from '../components/atoms/Input';
import happyFace from '../assets/img/happy-image.svg';
import Button from '../components/atoms/Button';

export default function ContactPage() {
  return (
    <main className="text-custom-gray-800 grid grid-cols-1 gap-4 mb-2 md:mx-32 lg:mx-42">
      <h1 className='text-custom-gray-900 text-xl font-semibold'>Contacto</h1>
      <p>
        Si te interesa saber más sobre mis proyectos, mi trayectoria, tienes
        alguna duda o comentario (¡todo consejo o aportación es más que
        bienvenida!), te animo a contactarme por la vía que prefieras.
      </p>
      <div className="flex flex-col gap-3">
        <Input label="Nombre" />
        <Input label="Email" />
        <Button>Enviar</Button>
      </div>
      <img src={happyFace} alt="happy face" className="w-32 h-32 mx-auto" />
    </main>
  );
}
