"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export interface ProductCardProps {
  title: string;
  description: string;
  price: string;
  rating: number;
  stock: boolean;
  image: string;
}

export default function ProductCard({
  title,
  description,
  price,
  rating,
  stock,
  image,
}: ProductCardProps) {
  return (
    <motion.article
      className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      aria-label={`${title} product card`}
    >
      <figure className="relative w-full h-56">
        <Image
          src={image}
          alt={`${title} image`}
          fill
          className="object-cover"
        />
        {!stock && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            Out of Stock
          </span>
        )}
      </figure>

      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-semibold text-center mb-2 dark:text-white">
          {title}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 text-center mb-2">
          {description}
        </p>
        <p className="text-center text-lg font-bold text-blue-600 dark:text-blue-400 mb-1">
          {price}
        </p>
        <p className="text-center text-yellow-500 mb-4">⭐ {rating}</p>

        <button
          className={`mt-auto w-full py-2 rounded-lg text-white font-medium shadow-md transition ${
            stock
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
          aria-disabled={!stock}
        >
          {stock ? "View More" : "Out of Stock"}
        </button>
      </div>
    </motion.article>
  );
}
