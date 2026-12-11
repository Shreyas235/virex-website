"use server";

import { getProductBySlug } from "@/lib/strapi";

export type FormState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

const TYPES = ["general", "product", "project-bulk", "dealer-distributor"] as const;
const STRAPI_URL = process.env.STRAPI_URL ?? "http://localhost:1337";

// Max length per field, so nobody can push huge text into the database.
const LIMITS: Record<string, number> = {
  name: 100, company: 150, role: 100, email: 150, phone: 20, city: 100, state: 100,
  productName: 150, application: 150, sizeSpecification: 200, quantityRange: 100,
  timeline: 100, businessType: 100, yearsInBusiness: 50, areasServed: 300, message: 2000,
};

function clean(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, LIMITS[key] ?? 200) : "";
}

export async function submitEnquiry(_prev: FormState, fd: FormData): Promise<FormState> {
  const values: Record<string, string> = {};
  for (const k of Object.keys(LIMITS)) values[k] = clean(fd, k);

  // Spam trap: real visitors never see or fill this field. Pretend success to bots.
  if (clean(fd, "website")) return { status: "success" };

  const typeRaw = clean(fd, "enquiryType");
  const enquiryType = (TYPES as readonly string[]).includes(typeRaw) ? typeRaw : "general";
  const productSlug = clean(fd, "productSlug");
  const sourcePage = clean(fd, "sourcePage").slice(0, 200);
  const consent = fd.get("consent") === "on";

  const errors: Record<string, string> = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!values.email && !values.phone) errors.phone = "Please give a phone number or an email address.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.phone && !/^[+()\d\s-]{7,20}$/.test(values.phone)) errors.phone = "Please enter a valid phone number.";
  if (!consent) errors.consent = "Please agree so we can contact you about this enquiry.";

  if (Object.keys(errors).length) {
    return { status: "error", errors, values: { ...values, consent: consent ? "on" : "" }, message: "Please check the highlighted fields." };
  }

  const token = process.env.STRAPI_LEAD_TOKEN;
  if (!token) {
    console.error("[lead] STRAPI_LEAD_TOKEN is not set");
    return { status: "error", values, message: "We could not send your enquiry right now. Please call us instead." };
  }

  const data: Record<string, unknown> = {
    enquiryType,
    ...Object.fromEntries(Object.entries(values).filter(([, v]) => v)),
    consent: true,
    sourcePage,
    leadStatus: "new",
    crmSyncStatus: "pending",
  };

  if (productSlug) {
    const p = await getProductBySlug(productSlug);
    if (p) {
      data.productName = data.productName || p.name;
    }
  }

  try {
    const res = await fetch(`${STRAPI_URL}/api/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ data }),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("[lead] Strapi refused the lead", res.status, await res.text());
      return { status: "error", values, message: "We could not send your enquiry right now. Please try again or call us." };
    }
  } catch (err) {
    console.error("[lead] could not reach Strapi", err);
    return { status: "error", values, message: "We could not send your enquiry right now. Please try again or call us." };
  }

  // Later: send e-mail notification and push to the CRM from here.
  return { status: "success" };
}
