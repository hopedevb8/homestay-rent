export type LinkItem = {
  label: string;
  href: string;
};

export type StoryCard = {
  image: string;
  alt: string;
  titleLines: string[];
  cta: string;
  href: string;
  location?: string;
};

export type StorySection = {
  lead: string;
  emphasis: string;
  tail: string;
  copy: string;
  cards: StoryCard[];
  badges?: string[];
};

export type QuoteBanner = {
  image: string;
  quote: string;
  logo: string;
  logoAlt: string;
};

export type PromiseCard = {
  image: string;
  alt: string;
  title: string;
  copy: string;
  link?: LinkItem;
};

export type ReviewCard = {
  quote: string;
  author: string;
  href: string;
};

export type RoomCard = {
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  specs: string[];
  price: string;
  href: string;
  tags?: string[];
};

export type RoomSection = {
  eyebrow: string;
  lead: string;
  emphasis: string;
  tail: string;
  copy: string;
  priceLabel: string;
  detailLabel: string;
  showMoreLabel: string;
  showLessLabel: string;
  initialCount: number;
  cards: RoomCard[];
};

export type FooterGroup = {
  title: string;
  links: LinkItem[];
};
