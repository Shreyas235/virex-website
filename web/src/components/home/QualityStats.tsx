import { Button } from "../Button";
import { Container } from "../Container";
import { ImagePlaceholder } from "../ImagePlaceholder";

const docs = [
  "[Test report: add when approved]",
  "[Certificate: add when verified]",
  "[Inspection process overview]",
];
const stats = [
  "[Verified fact, e.g. years in business]",
  "[Verified fact, e.g. states served]",
  "[Verified fact, e.g. dealers]",
  "[Verified fact, e.g. quality checks]",
];

export function QualityStats() {
  return (
    <>
      <section className="bg-surface py-20">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-extrabold leading-tight text-primary md:text-4xl">
              QUALITY IS BUILT INTO THE DETAILS.
            </h2>
            <p className="mb-7 text-[17px] leading-[1.7]">
              Product confidence begins with clear specifications and disciplined quality practices. Learn about VIREX&apos;s product checks, inspection approach and applicable standards.
            </p>
            <ul className="mb-7 space-y-3">
              {docs.map((d) => (
                <li key={d} className="flex items-center justify-between gap-4 rounded-md border border-line bg-white px-[18px] py-3.5">
                  <span className="font-bold text-primary">{d}</span>
                  <span className="text-[13px] font-bold text-secondary">PDF ↓</span>
                </li>
              ))}
            </ul>
            <Button href="/quality">QUALITY &amp; COMPLIANCE</Button>
          </div>
          <ImagePlaceholder label="Real factory or testing photo (client to provide)" className="aspect-[5/4] w-full rounded-md" />
        </Container>
      </section>

      <section className="bg-white pb-[72px] pt-16">
        <Container>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s} className="border-t-4 border-accent pt-4 [border-image:linear-gradient(90deg,#A87A05,#FBE28A,#E0A90F)_1]">
                <p className="text-4xl font-extrabold text-gold">[00]</p>
                <p className="mt-1.5 text-sm text-muted">{s}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-muted">Show numbers only after VIREX provides evidence and approval.</p>
        </Container>
      </section>
    </>
  );
}
