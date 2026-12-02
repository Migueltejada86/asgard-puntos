import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/imprimir")({ component: Imprimir });

const PIEZAS = [
  {
    src: "/print/asgard-resena-a6.jpg",
    file: "asgard-resena-a6.jpg",
    title: "Flyer vertical",
    hint: "A6 · para la silla",
  },
  {
    src: "/print/asgard-resena-mostrador.jpg",
    file: "asgard-resena-mostrador.jpg",
    title: "Tarjeta horizontal",
    hint: "A6 · para el mostrador",
  },
] as const;

function Imprimir() {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 print:hidden">
        <Link to="/" className="text-sm tracking-[0.16em] text-primary uppercase">
          ASGARD
        </Link>
        <a
          href="/print/asgard-resena.pdf"
          download="asgard-resena.pdf"
          className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-fg"
        >
          Bajar PDF
        </a>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-16">
        <p className="text-xs tracking-[0.28em] text-primary uppercase print:hidden">Para imprimir</p>
        <h1 className="mt-2 font-display text-3xl text-cream print:hidden">Reseña en Google</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted print:hidden">
          Mantené apretada cada foto y tocá <span className="text-cream">Descargar imagen</span>. Si estás en la compu,
          bajá el PDF y mandalo a la imprenta en A6, tamaño real.
        </p>

        <div className="mt-8 space-y-10">
          {PIEZAS.map((p) => (
            <figure key={p.src}>
              <figcaption className="mb-3 flex items-baseline justify-between print:hidden">
                <span className="font-display text-lg text-cream">{p.title}</span>
                <span className="text-xs tracking-widest text-muted uppercase">{p.hint}</span>
              </figcaption>
              <a href={p.src} download={p.file}>
                <img src={p.src} alt={p.title} className="w-full rounded-md border border-primary/40" />
              </a>
              <a
                href={p.src}
                download={p.file}
                className="mt-3 inline-flex min-h-11 items-center text-sm text-primary underline print:hidden"
              >
                Guardar {p.file}
              </a>
            </figure>
          ))}
        </div>
      </main>
    </div>
  );
}
