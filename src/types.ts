export interface Imovel {
  id: number;
  title: string;
  price: string;
  priceNumeric: number;
  location: string;
  area: string;
  description: string;
  details: string[];
  tags: string[];
  images: string[];
  highlights: { label: string; value: string }[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatarUrl: string;
  location: string;
}
