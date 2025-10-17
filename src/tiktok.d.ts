// tiktok.d.ts

/**
 * Declara la interfaz global para el objeto 'ttq' de TikTok Pixel.
 */
interface Ttq {
  track: (eventName: string, properties?: Record<string, unknown>) => void;
  // Puedes agregar otros métodos si los usas, como load, init, page, etc.
  // init: (pixelId: string) => void;
}

/**
 * Extiende la interfaz Window de TypeScript para incluir el objeto ttq.
 */
interface Window {
  ttq?: Ttq; // Usamos '?' para indicar que ttq puede ser undefined (aún no cargado o bloqueado)
}
