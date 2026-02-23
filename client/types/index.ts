export interface EMIPlan {
  _id: string;
  months: number;
  interestRate: number;
  processingFee: number;
  cashback: number;
}

export interface Variant {
  _id: string;
  color: string;
  storage: string;
  price: number;
  mrp: number;
  images: string[];
}

export interface Product {
  _id: string;
  title: string;
  slug: string;
  description: string;
  variants: Variant[];
  emiPlans: EMIPlan[];
  features?: string[];
}
