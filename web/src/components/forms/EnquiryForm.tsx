"use client";

import { useActionState } from "react";
import { submitEnquiry, type FormState } from "@/app/get-a-quote/actions";

type Kind = "general" | "product" | "project-bulk" | "dealer-distributor";

const initial: FormState = { status: "idle" };

const input =
  "w-full rounded border border-line bg-white px-3.5 py-3 text-[15px] text-ink outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20";

function Field({
  label, name, error, required, children,
}: { label: string; name: string; error?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-bold text-primary">
        {label}{required && <span className="text-red-600"> *</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-[13px] text-red-600" role="alert">{error}</p>}
    </div>
  );
}

export function EnquiryForm({
  kind, productSlug, productName, sourcePage, submitLabel = "SEND ENQUIRY",
}: { kind: Kind; productSlug?: string; productName?: string; sourcePage: string; submitLabel?: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div className="rounded-md border border-line border-t-4 border-t-accent bg-surface p-8" role="status">
        <h2 className="mb-2 text-2xl font-extrabold text-primary">Thank you. We have received your enquiry.</h2>
        <p className="leading-relaxed text-muted">The VIREX team will contact you shortly. For anything urgent, please call us directly.</p>
      </div>
    );
  }

  const text = (name: string, label: string, opts: { required?: boolean; type?: string; autoComplete?: string } = {}) => (
    <Field label={label} name={name} error={e[name]} required={opts.required}>
      <input id={name} name={name} type={opts.type ?? "text"} defaultValue={v[name] ?? ""} autoComplete={opts.autoComplete} className={input} aria-invalid={!!e[name]} />
    </Field>
  );

  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="enquiryType" value={kind} />
      <input type="hidden" name="sourcePage" value={sourcePage} />
      {productSlug && <input type="hidden" name="productSlug" value={productSlug} />}

      {/* Spam trap: hidden from people, bots tend to fill it */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {state.status === "error" && state.message && (
        <p className="rounded border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{state.message}</p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {text("name", "Full name", { required: true, autoComplete: "name" })}
        {text("company", "Company", { autoComplete: "organization" })}
        {text("phone", "Phone / WhatsApp", { type: "tel", autoComplete: "tel" })}
        {text("email", "Email", { type: "email", autoComplete: "email" })}
        {text("city", "City")}
        {text("state", "State")}
      </div>

      {(kind === "product" || kind === "general") && (
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Product" name="productName">
            <input id="productName" name="productName" defaultValue={v.productName ?? productName ?? ""} className={input} />
          </Field>
          {text("sizeSpecification", "Size / specification")}
        </div>
      )}

      {kind === "project-bulk" && (
        <div className="grid gap-5 sm:grid-cols-2">
          {text("role", "Your role")}
          {text("application", "Project / application")}
          {text("productName", "Products needed")}
          {text("sizeSpecification", "Sizes / specifications")}
          {text("quantityRange", "Approximate quantity")}
          {text("timeline", "Required by")}
        </div>
      )}

      {kind === "dealer-distributor" && (
        <div className="grid gap-5 sm:grid-cols-2">
          {text("businessType", "Type of business")}
          {text("yearsInBusiness", "Years in business")}
          <div className="sm:col-span-2">{text("areasServed", "Areas you serve")}</div>
        </div>
      )}

      <Field label="Message" name="message">
        <textarea id="message" name="message" rows={5} defaultValue={v.message ?? ""} className={input} />
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" name="consent" defaultChecked={v.consent === "on"} className="mt-1 h-4 w-4 accent-primary" aria-invalid={!!e.consent} />
          <span>I agree that VIREX may contact me about this enquiry. See our <a href="/privacy" className="underline">Privacy Policy</a>.</span>
        </label>
        {e.consent && <p className="mt-1 text-[13px] text-red-600" role="alert">{e.consent}</p>}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded border-2 border-primary bg-primary px-8 py-3.5 text-sm font-extrabold tracking-wide text-white transition-colors hover:border-secondary hover:bg-secondary disabled:opacity-60"
      >
        {pending ? "SENDING…" : submitLabel}
      </button>
    </form>
  );
}
