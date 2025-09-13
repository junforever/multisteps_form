import { Button } from "./button";
import YouTube from "./icons/Youtube";
import Instagram from "./icons/Instagram";
import Tiktok from "./icons/Tiktok";
import Facebook from "./icons/Facebook";
import Pinterest from "./icons/Pinterest";

export function End() {
  return (
    <div className="flex h-screen w-full items-center justify-center px-4 py-8 font-sans">
      <div className="flex w-full max-w-md flex-col items-center">
        <h2 className="mb-6 text-center text-4xl font-semibold text-white">
          ¡Felicidades por dar el paso más importante! No solo te has registrado
          a un taller, acabas de invertir en tu habilidad más poderosa: la de
          crear. Bienvenido al camino donde la lógica fluye, la intuición se
          agudiza y los resultados vibran. ¡Atent@ a tu correo!
        </h2>
        <p>
          Esto es solo el comienzo de nuestro viaje juntos. Me encantaría
          conectar contigo personalmente. Sígueme en mis redes y envíame un
          mensaje directo contándome qué es lo que más te emociona crear.
          ¡Prometo leerlos todos!
        </p>
        <div className="flex gap-4">
          <Button
            variant="slack"
            className="bg-button-slack"
            onClick={() =>
              window.open("https://www.youtube.com/@jun4automation", "_blank")
            }
          >
            <YouTube />
          </Button>
          <Button variant="slack">
            <Tiktok />
          </Button>
          <Button variant="slack">
            <Instagram />
          </Button>
          <Button variant="slack">
            <Facebook />
          </Button>
          <Button variant="slack">
            <Pinterest />
          </Button>
        </div>
        <p>Ya puedes cerrar esta venta. ¡Nos vemos en vivo!</p>
      </div>
    </div>
  );
}
