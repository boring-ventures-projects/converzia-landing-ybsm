export interface Testimonial {
  id: number;
  testimonial: string;
  author: string;
  role: string;
  avatar: string;
}

export type TestimonialPosition = "front" | "middle" | "back";
