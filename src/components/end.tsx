import { useState } from 'react';
import YouTube from '@/components/icons/Youtube';
import Instagram from '@/components/icons/Instagram';
import Tiktok from '@/components/icons/Tiktok';
import Facebook from '@/components/icons/Facebook';
import Pinterest from '@/components/icons/Pinterest';
import BlurText from '@/components/react-bits/BlurText';
import ElectricBorder from '@/components/react-bits/ElectricBorder';
import SplitText from '@/components/react-bits/SplitText';
import { Logo } from '@/components/logo';

const iconsClasses = 'transition-all hover:scale-125 duration-500';
const pClasses =
  'text-slack-purple mb-6 text-center text-base font-semibold transition-opacity duration-700 ease-in';

export function End() {
  const [viewWelcome, setViewWelcome] = useState(false);
  const handleAnimationComplete = () => {
    setViewWelcome(true);
  };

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
          ¡Ya casi estás dentro! Te hemos enviado un <b>correo</b> a la dirección que registraste en
          el formulario. Solo necesitas abrirlo y confirmar tu participación en el evento.
          <br />
          <br />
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
              href="https://www.youtube.com/@jun4automation"
              target="_blank"
              className={iconsClasses}
              rel="noopener noreferrer"
            >
              <YouTube size={3} />
            </a>
            <a
              href="https://www.tiktok.com/@jun4automation"
              target="_blank"
              className={iconsClasses}
              rel="noopener noreferrer"
            >
              <Tiktok size={3} />
            </a>
            <a
              href="https://www.instagram.com/jun4automation/"
              target="_blank"
              className={iconsClasses}
              rel="noopener noreferrer"
            >
              <Instagram size={3} />
            </a>
            <a
              href="https://www.facebook.com/jun4automation/"
              target="_blank"
              className={iconsClasses}
              rel="noopener noreferrer"
            >
              <Facebook size={3} />
            </a>
            <a
              href="https://www.pinterest.com/jun4automation/"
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
          {/* <br />
          <br />
          Ya puedes cerrar esta ventana. */}
        </p>
        {viewWelcome && (
          <SplitText
            text="Ya puedes cerrar esta ventana."
            className="text-slack-purple pointer-events-none text-base font-semibold select-none"
            delay={100}
            duration={0.4}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
          />
        )}
      </div>
    </div>
  );
}
