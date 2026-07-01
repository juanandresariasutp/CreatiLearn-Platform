export default function Home() {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-background px-6 py-16">
      <section className="w-full max-w-3xl text-center">
        <p className="text-muted-foreground text-sm font-semibold uppercase tracking-[0.18em]">
          Plataforma de cursos online
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
          Creati Learn
        </h1>
        <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg leading-8">
          Base inicial del frontend lista para construir la experiencia de
          estudiantes, instructores y administradores.
        </p>
        <div className="mt-10 flex justify-center">
          <span className="text-muted-foreground rounded-full border px-5 py-2 text-sm font-medium">
            Fase 2 en progreso
          </span>
        </div>
      </section>
    </main>
  );
}
