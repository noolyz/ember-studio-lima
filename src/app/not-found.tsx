import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center bg-ivory">
      <Container className="text-center">
        <p className="text-label text-stone mb-6">404</p>
        <h1 className="text-display-lg text-ink mb-6">Página no encontrada</h1>
        <p className="text-body-lg text-stone max-w-md mx-auto mb-10">
          La página que buscas no existe o ha sido movida.
        </p>
        <Button href="/">Volver al inicio</Button>
      </Container>
    </section>
  );
}
