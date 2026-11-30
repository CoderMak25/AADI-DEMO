export interface NavLink {
  label: string;
  href: string;
}

export interface ProofMetric {
  title: string;
  subtitle: string;
}

export interface SystemCardItem {
  id: string;
  number: string;
  titleLines: string[];
  tag: string;
  features: string[];
  mini: string;
  image: string;
  imageAlt: string;
}

export interface PortfolioItem {
  number: string;
  titleLines: string[];
  description: string;
}

export interface CapacityMetric {
  value: string;
  label: string;
}

export interface StandardTileItem {
  title: string;
  description: string;
}

export interface EngineeringCardItem {
  eyebrow: string;
  titleLines: string[];
  description: string;
  image: string;
  imageAlt: string;
}

export interface FlowStepItem {
  step: string;
  titleLines: string[];
}

export interface PassportDatum {
  label: string;
  value: string;
}

export interface CertificationItem {
  name: string;
  description: string;
  status: "verified" | "in-progress";
}

export interface PhilosophyCardItem {
  kicker: string;
  title: string;
  sanskrit: string;
  description: string;
  variant: "light" | "dark" | "green";
}
