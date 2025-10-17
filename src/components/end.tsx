import { useState, useEffect } from 'react';
import YouTube from '@/components/icons/Youtube';
import Instagram from '@/components/icons/Instagram';
import Tiktok from '@/components/icons/Tiktok';
import Facebook from '@/components/icons/Facebook';
import Pinterest from '@/components/icons/Pinterest';
import BlurText from '@/components/react-bits/BlurText';
import ElectricBorder from '@/components/react-bits/ElectricBorder';
import { Logo } from '@/components/logo';

const iconsClasses = 'transition-all hover:scale-125 duration-500';
const pClasses =
  'text-slack-purple mb-6 text-center text-base font-semibold transition-opacity duration-700 ease-in';

export function End() {
  const [viewWelcome, setViewWelcome] = useState(false);
  const handleAnimationComplete = () => {
    setViewWelcome(true);
  };

  useEffect(() => {
    if (window.ttq) {
      window.ttq.track('CompleteRegistration', {
        content_name: 'Registro de Usuario',
      });
    }
  }, []);

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-white px-4 py-8 font-sans">
      <div className="flex w-full max-w-md flex-col items-center gap-y-4">
        <Logo />
        <BlurText
          text="¡Felicidades por dar el paso más importante! Esto no es solo un taller, es una inversión en tu habilidad más poderosa: la de CREAR!!!"
          delay={100}
          animateBy="words"
          direction="top"
          className="text-slack-dark-purple pointer-events-none mb-8 justify-center text-2xl font-bold select-none"
          onAnimationComplete={handleAnimationComplete}
        />
        <p
          className={`pointer-events-none italic select-none ${pClasses} ${viewWelcome ? 'opacity-100' : 'opacity-0'}`}
        >
          ¡Ya casi estás dentro!{' '}
          <b>Te hemos enviado un correo a la dirección que registraste en el formulario.</b> Solo
          necesitas abrirlo y confirmar tu participación en el evento.
        </p>
        <p
          className={`pointer-events-none italic select-none ${pClasses} ${viewWelcome ? 'opacity-100' : 'opacity-0'}`}
        >
          Bienvenido al camino donde{' '}
          <b>la LÓGICA fluye, la INTUICIÓN se agudiza y los RESULTADOS vibran</b>.
        </p>
        <ElectricBorder
          color="#611f69"
          speed={1}
          chaos={0.5}
          thickness={2.5}
          style={{ borderRadius: 16 }}
        >
          <div className="flex gap-8 p-4">
            <a
              href="https://www.youtube.com/@vibecodeandflow?sub_confirmation=1"
              target="_blank"
              className={iconsClasses}
              rel="noopener noreferrer"
            >
              <YouTube size={3} />
            </a>
            <a
              href="https://www.tiktok.com/@vibecodeandflow"
              target="_blank"
              className={iconsClasses}
              rel="noopener noreferrer"
            >
              <Tiktok size={3} />
            </a>
            <a
              href="https://www.instagram.com/vibecodeandflow/"
              target="_blank"
              className={iconsClasses}
              rel="noopener noreferrer"
            >
              <Instagram size={3} />
            </a>
            <a
              href="https://www.facebook.com/vibecodeandflow/"
              target="_blank"
              className={iconsClasses}
              rel="noopener noreferrer"
            >
              <Facebook size={3} />
            </a>
            <a
              href="https://www.pinterest.com/vibecodeandflow/"
              target="_blank"
              className={iconsClasses}
              rel="noopener noreferrer"
            >
              <Pinterest size={3} />
            </a>
          </div>
        </ElectricBorder>
        <p
          className={`pointer-events-none mt-6 select-none ${pClasses} ${viewWelcome ? 'opacity-100' : 'opacity-0'}`}
        >
          Sígueme en mis redes y envíame un mensaje directo contándome: qué es lo que más te
          emocionaría crear? ¡Prometo leerlos todos ... Nos vemos en vivo!
        </p>
        <p
          className={`pointer-events-none select-none ${pClasses} ${viewWelcome ? 'opacity-100' : 'opacity-0'}`}
        >
          Ya puedes cerrar esta ventana.
        </p>
      </div>
    </div>
  );
}
