import { Button } from "../Button";
import { Container } from "../Container";

export function HelpChoosing() {
  return (
    <section className="bg-surface py-[72px]">
      <Container>
        <div className="flex flex-col gap-6 rounded-md border border-t-4 border-line border-t-accent bg-white p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <h2 className="mb-2.5 text-3xl font-extrabold text-primary">NEED HELP CHOOSING?</h2>
            <p className="text-[17px] leading-relaxed text-muted">
              Share your application and requirement. Our team will guide you to the right product page.
            </p>
          </div>
          <Button href="/contact" className="shrink-0">TALK TO OUR TEAM</Button>
        </div>
      </Container>
    </section>
  );
}
