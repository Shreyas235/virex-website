// Shapes of the data returned by Strapi 5 (flat format, no "attributes" wrapper).

export type Media = {
  id: number;
  url: string;
  alternativeText?: string | null;
  width?: number | null;
  height?: number | null;
  name?: string;
  size?: number;
  ext?: string;
};

export type Seo = {
  metaTitle?: string | null;
  metaDescription?: string | null;
  canonicalUrl?: string | null;
  noIndex?: boolean | null;
  ogImage?: Media | null;
};

// Strapi "blocks" rich text. Rendered by components/Blocks.tsx
export type BlockNode = {
  type: string;
  level?: number;
  format?: "ordered" | "unordered";
  children?: any[]; // eslint-disable-line @typescript-eslint/no-explicit-any
};

export type Category = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  description?: string | null;
  image?: Media | null;
  displayOrder?: number | null;
  seo?: Seo | null;
};

export type Application = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  description?: string | null;
  image?: Media | null;
};

export type Resource = {
  id: number;
  documentId: string;
  title: string;
  documentType: string;
  file?: Media | null;
  version?: string | null;
  issueDate?: string | null;
  leadGated?: boolean | null;
};

export type Faq = {
  id: number;
  documentId: string;
  question: string;
  answer: BlockNode[];
};

export type Construction = {
  conductorMaterial?: string | null;
  conductorClassStranding?: string | null;
  coreCount?: string | null;
  insulation?: string | null;
  sheath?: string | null;
  armourShielding?: string | null;
};

export type SpecRow = {
  id: number;
  sizeMm2?: string | null;
  cores?: string | null;
  ratedVoltage?: string | null;
  temperatureRange?: string | null;
  overallDiameter?: string | null;
  length?: string | null;
  notes?: string | null;
};

export type Product = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  shortDescription?: string | null;
  longDescription?: BlockNode[] | null;
  images?: Media[] | null;
  category?: Category | null;
  applications?: Application[] | null;
  construction?: Construction | null;
  specTable?: SpecRow[] | null;
  performanceProperties?: BlockNode[] | null;
  installationLimitations?: string | null;
  applicableStandards?: string | null;
  resources?: Resource[] | null;
  faqs?: Faq[] | null;
  relatedProducts?: Product[] | null;
  seo?: Seo | null;
};

export type Article = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  body?: BlockNode[] | null;
  coverImage?: Media | null;
  topic?: "popular-questions" | "comparisons" | "myths-vs-facts" | null;
  author?: string | null;
  technicalReviewer?: string | null;
  relatedProducts?: Product[] | null;
  publishedAt?: string | null;
  updatedAt?: string | null;
  seo?: Seo | null;
};
