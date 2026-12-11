import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-secondary">Error 404</p>
      <h1 className="mb-4 text-4xl font-extrabold text-primary">This page could not be found</h1>
      <p className="mx-auto mb-8 max-w-md text-muted">The page may have moved, or the address may be wrong. Try the products page or contact the VIREX team.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href="/products">EXPLORE PRODUCTS</Button>
        <Button href="/contact" variant="secondary">CONTACT US</Button>
      </div>
    </Container>
  );
}
