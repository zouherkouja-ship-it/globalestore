export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  sizes: string[];
  images: string[];
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  colors: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}



export const featuredProduct: Product = {
  id: "sky-blue-smiley-tee",
  name: "Sky Blue Embroidered Smiley Tee",
  price: 25,
  description:
    "Crafted from premium cotton with a minimalist embroidered smile design. Soft, breathable, lightweight, and perfect for everyday wear.",
  features: [
    "Premium Cotton",
    "Embroidered Logo",
    "Oversized Fit",
    "Unisex",
    "High Quality Stitching",
    "Everyday Essential",
  ],
  sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  images: [
    "/images/product-folded.jpg",
    "/images/product-front.jpg",
    "/images/product-embroidery.jpg",
    "/images/product-lifestyle.jpg",
  ],
  category: "T-Shirts",
  rating: 4.9,
  reviews: 156,
  inStock: true,
  colors: ["Sky Blue", "White", "Black"],
};

export const products: Product[] = [
  featuredProduct,
  {
    id: "white-smiley-tee",
    name: "White Embroidered Smiley Tee",
    price: 25,
    description:
      "Clean white premium cotton tee with minimalist embroidered smile. The perfect wardrobe staple.",
    features: [
      "Premium Cotton",
      "Embroidered Logo",
      "Oversized Fit",
      "Unisex",
      "High Quality Stitching",
      "Everyday Essential",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: ["/images/product-front.jpg"],
    category: "T-Shirts",
    rating: 4.8,
    reviews: 89,
    inStock: true,
    colors: ["White"],
  },
  {
    id: "black-smiley-tee",
    name: "Black Embroidered Smiley Tee",
    price: 25,
    description:
      "Bold black premium cotton tee with contrasting embroidered smile design. Streetwear essential.",
    features: [
      "Premium Cotton",
      "Embroidered Logo",
      "Oversized Fit",
      "Unisex",
      "High Quality Stitching",
      "Everyday Essential",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: ["/images/product-folded.jpg"],
    category: "T-Shirts",
    rating: 4.7,
    reviews: 67,
    inStock: true,
    colors: ["Black"],
  },
  {
    id: "sky-blue-hoodie",
    name: "Sky Blue Oversized Hoodie",
    price: 55,
    originalPrice: 65,
    description:
      "Ultra-soft oversized hoodie in signature sky blue. Features kangaroo pocket and ribbed cuffs.",
    features: [
      "Premium Fleece",
      "Oversized Fit",
      "Kangaroo Pocket",
      "Unisex",
      "Ribbed Cuffs",
      "Pre-shrunk",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/product-lifestyle.jpg"],
    category: "Hoodies",
    rating: 4.9,
    reviews: 42,
    inStock: true,
    colors: ["Sky Blue", "Black", "Gray"],
  },
  {
    id: "minimal-cap",
    name: "Minimal Logo Cap",
    price: 20,
    description:
      "Classic dad cap with embroidered GLOBALE logo. Adjustable strap, premium cotton twill.",
    features: [
      "Premium Cotton Twill",
      "Embroidered Logo",
      "Adjustable Strap",
      "Unisex",
      "Curved Brim",
      "One Size",
    ],
    sizes: ["One Size"],
    images: ["/images/product-embroidery.jpg"],
    category: "Accessories",
    rating: 4.6,
    reviews: 34,
    inStock: true,
    colors: ["Beige", "Black", "White"],
  },
  {
    id: "essential-socks",
    name: "Premium Essential Socks (3-Pack)",
    price: 15,
    description:
      "Ultra-comfortable crew socks in sky blue, white, and black. Cushioned sole and seamless toe.",
    features: [
      "Premium Cotton Blend",
      "Cushioned Sole",
      "Seamless Toe",
      "Unisex",
      "Reinforced Heel",
      "3-Pack",
    ],
    sizes: ["S/M", "L/XL"],
    images: ["/images/product-folded.jpg"],
    category: "Accessories",
    rating: 4.8,
    reviews: 78,
    inStock: true,
    colors: ["Multi"],
  },
];

export const reviews: Review[] = [
  {
    id: "1",
    name: "Sarah M.",
    rating: 5,
    text: "Amazing quality and beautiful color. The fabric feels so soft against the skin. Definitely ordering more!",
    date: "2026-01-15",
    verified: true,
  },
  {
    id: "2",
    name: "James K.",
    rating: 5,
    text: "The embroidery looks premium. You can tell it's high-quality stitching. The oversized fit is perfect.",
    date: "2026-01-12",
    verified: true,
  },
  {
    id: "3",
    name: "Emily R.",
    rating: 5,
    text: "Very comfortable and stylish. I've gotten so many compliments wearing this tee. Worth every penny!",
    date: "2026-01-10",
    verified: true,
  },
  {
    id: "4",
    name: "Michael T.",
    rating: 5,
    text: "Fast shipping and the packaging was beautiful. The shirt exceeded my expectations. Will be a repeat customer.",
    date: "2026-01-08",
    verified: true,
  },
  {
    id: "5",
    name: "Aisha N.",
    rating: 4,
    text: "Love the minimal design. The color is exactly as shown. Sizing runs slightly large so keep that in mind.",
    date: "2026-01-05",
    verified: true,
  },
  {
    id: "6",
    name: "David L.",
    rating: 5,
    text: "Best t-shirt I've owned. The cotton quality is unmatched. The smiley embroidery adds the perfect touch.",
    date: "2026-01-03",
    verified: true,
  },
];

export const coupons = [
  { code: "GLOBALE10", discount: 10, type: "percentage" as const },
  { code: "WELCOME20", discount: 20, type: "percentage" as const },
  { code: "FREESHIP", discount: 5, type: "fixed" as const },
];
