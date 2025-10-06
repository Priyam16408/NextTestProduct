import type { NextApiRequest, NextApiResponse } from "next";

// type Product = {
//   id: number;
//   title: string;
//   description: string;
//   price: string;
//   rating: number;
//   stock: boolean;
//   image: string;
// };
interface Product {
  id: number;
  title: string;
  description: string;
  price: string;
  rating: number;
  image: string;
  stock: boolean;
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Product[]>
) {
  const products: Product[] = [
    {
      id: 1,
      title: "Eco Water Bottle",
      description: "Double-walled stainless steel bottle that keeps drinks cold for 24 hours.",
      price: "$29.99",
      rating: 4.8,
      stock: true,
      image: "/bottle.jpg",
    },
    {
      id: 2,
      title: "Coffee Cup",
      description: "Ceramic mug with a sleek design, perfect for your morning coffee.",
      price: "$19.99",
      rating: 4.5,
      stock: true,
      image: "/products.jpg",
    },
    {
      id: 3,
      title: "Wireless Headphones",
      description: "Noise-cancelling, long battery life, and crystal-clear sound.",
      price: "$99.99",
      rating: 4.6,
      stock: false,
      image: "/Headphones.jpg",
    },
  ];

  res.status(200).json(products);
}
