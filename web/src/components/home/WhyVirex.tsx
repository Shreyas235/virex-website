"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "../Container";
import { ImagePlaceholder } from "../ImagePlaceholder";

const points = [
  { title: "Product information that is easy to understand", text: "Explore relevant specifications and product details." },
  { title: "Solutions organised by application", text: "Find products based on the needs of your project." },
  { title: "Technical resources within reach", text: "Access available catalogues and datasheets in one place." },
  { title: "Support for your requirement", text: "Connect with our team for product, dealer and project enquiries." },
  { title: "A partner-focused approach", text: "A clear channel to discuss business association and distribution opportunities." },
];

export function WhyVirex() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="bg-primary py-20 text-white">
      <Container>
        <h2 className="mb-12 max-w-[40rem] text-3xl font-extrabold leading-tight md:text-4xl">
          MORE THAN A CONNECTION. A CLEARER WAY TO CHOOSE.
        </h2>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ImagePlaceholder
              dark
              label={`Feature image ${active + 1} of ${points.length} (cut-away cable or product detail)`}
              className="aspect-[4/3] w-full rounded-md"
            />
          </div>
          <ol>
            {points.map((p, i) => (
              <li
                key={p.title}
                data-index={i}
                ref={(el) => { refs.current[i] = el as unknown as HTMLDivElement; }}
                className={`flex min-h-[42vh] items-center border-l-[3px] pl-6 transition-colors ${
                  i === active ? "border-accent" : "border-[#2A4A8A]"
                }`}
              >
                <div>
                  <p className={`mb-1.5 text-xs font-bold tracking-[0.12em] ${i === active ? "text-accent-soft" : "text-[#A9B9DB]"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className={`text-2xl font-extrabold ${i === active ? "text-white" : "text-[#A9B9DB]"}`}>{p.title}</h3>
                  <p className={`mt-2 max-w-md leading-relaxed text-[#DCE4F5] transition-opacity ${i === active ? "opacity-100" : "opacity-0"}`}>
                    {p.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
