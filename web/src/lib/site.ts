// Central place for navigation and company details.
// Placeholders in [brackets] must be replaced with VIREX-approved facts.

export const siteConfig = {
  name: "VIREX",
  tagline: "Powering Every Connection",
  legalName: "[Legal name to confirm]",
  phone: "[Phone]",
  email: "[Email]",
  address: "[Registered / office address]",
  hours: "[Business hours]",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About VIREX", href: "/about" },
  { label: "Products", href: "/products", mega: true },
  { label: "Applications", href: "/applications" },
  { label: "Quality", href: "/quality" },
  { label: "Knowledge Centre", href: "/knowledge-centre" },
  { label: "Downloads", href: "/downloads" },
  { label: "Contact Us", href: "/contact" },
];

// Candidate categories — confirm with VIREX before publishing.
export const megaMenu = {
  wires: [{ label: "Building wires", href: "/products/building-wires" }],
  cables: [
    {
      group: "Light duty",
      items: [
        { label: "Flexible cables", href: "/products/flexible-cables" },
        { label: "Submersible cables", href: "/products/submersible-cables" },
      ],
    },
    {
      group: "Power & industrial",
      items: [
        { label: "Power cables", href: "/products/power-cables" },
        { label: "Control cables", href: "/products/control-cables" },
        { label: "Instrumentation cables", href: "/products/instrumentation-cables" },
        { label: "Solar PV cables", href: "/products/solar-pv-cables" },
      ],
    },
    {
      group: "Communication",
      items: [
        { label: "Communication / data cables", href: "/products/communication-data-cables" },
      ],
    },
  ],
};

export const quoteHref = "/get-a-quote";
export const partnerHref = "/become-a-partner";
