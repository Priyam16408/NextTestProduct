import ProductCard from "../components/ProductCard";
import ThemeToggle from "../components/ThemeToggle";

interface Product {
  id: number;
  title: string;
  description: string;
  price: string;
  rating: number;
  stock: boolean;
  image: string;
}

async function getProducts(): Promise<Product[]> {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default async function Page() {
  const products = await getProducts();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 space-y-6">
      <ThemeToggle />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </main>
  );
}
