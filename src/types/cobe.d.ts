declare module "cobe" {
  export type Globe = {
    destroy: () => void;
    update: (state?: Record<string, unknown>) => void;
  };

  export type COBEOptions = Record<string, unknown>;

  export default function createGlobe(
    canvas: HTMLCanvasElement,
    options: COBEOptions,
  ): Globe;
}
