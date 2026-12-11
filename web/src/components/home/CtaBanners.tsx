import { Button } from "../Button";
import { Container } from "../Container";
import { partnerHref, quoteHref } from "@/lib/site";

export function CtaBanners() {
  return (
    <section className="bg-white pb-20">
      <Container className="grid gap-6 md:grid-cols-2">
        <div className="rounded-md bg-primary p-10 text-white md:p-11">
          <h2 className="mb-3.5 text-3xl font-extrabold leading-tight">HAVE A PROJECT OR BULK REQUIREMENT?</h2>
          <p className="mb-6 leading-relaxed text-[#DCE4F5]">
            Tell us about your application, product requirement and expected quantity. Submit an enquiry and our team will get in touch.
          </p>
          <Button href={quoteHref} variant="accent">REQUEST A QUOTE</Button>
        </div>
        <div className="rounded-md bg-secondary p-10 text-white md:p-11">
          <h2 className="mb-3.5 text-3xl font-extrabold leading-tight">GROW WITH VIREX.</h2>
          <p className="mb-6 leading-relaxed text-[#E6EDFB]">
            Interested in becoming a dealer or distributor? Share your business details and operating location. Our team can review your enquiry and discuss potential partnership opportunities.
          </p>
          <Button href={partnerHref} variant="outlineLight">BECOME A CHANNEL PARTNER</Button>
        </div>
      </Container>
    </section>
  );
}
