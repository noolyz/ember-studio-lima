export interface Project {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  services: string[];
  color: string;
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  deliverables: string[];
  approach: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  duration: string;
}

export interface PricingTier {
  name: string;
  price: string;
  deliveryTime: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface NavLink {
  href: string;
  label: string;
}
