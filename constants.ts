import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Velocity Nitro 2",
    brand: "Puma",
    price: 140,
    category: "running",
    image: "/pictures/usama-akram-kP6knT7tjn4-unsplash.jpg",
    description: "Experience the ultimate lightweight cushioning with Velocity Nitro 2. Designed for speed and comfort.",
  },
  {
    id: 2,
    name: "Ultraboost Light",
    brand: "Adidas",
    price: 190,
    category: "running",
    image: "/pictures/maksim-larin-ezdrvzA1hZw-unsplash.jpg",
    description: "Epic energy. Lightest ever. The new Ultraboost Light is our lightest Ultraboost ever.",
  },
  {
    id: 3,
    name: "Air Max 270",
    brand: "Nike",
    price: 160,
    category: "casual",
    image: "/pictures/ryan-plomp-jvoZ-Aux9aw-unsplash.jpg",
    description: "Nike's first lifestyle Air Max brings you style, comfort and big attitude.",
  },
  {
    id: 4,
    name: "Triple S Sneaker",
    brand: "Balenciaga",
    price: 950,
    category: "casual",
    image: "/pictures/paul-gaudriault-a-QH9MAAVNI-unsplash.jpg",
    description: "American oversized style, these sneakers are a statement piece for the bold.",
  },
  {
    id: 5,
    name: "Gel-Kayano 30",
    brand: "Asics",
    price: 160,
    category: "running",
    image: "/pictures/ryan-waring-164_6wVEHfI-unsplash.jpg",
    description: "From 5Ks to full marathons, the GEL-KAYANO™ 30 shoe is designed to provide advanced stability.",
  },
  {
    id: 6,
    name: "Oxford Cap Toe",
    brand: "Allen Edmonds",
    price: 395,
    category: "formal",
    image: "/pictures/maksim-larin-NOpsC3nWTzY-unsplash.jpg",
    description: "The classic cap-toe oxford. A timeless essential for every sophisticated wardrobe.",
  }
];

export const TAX_RATE = 0.08;
export const SHIPPING_COST = 15;
