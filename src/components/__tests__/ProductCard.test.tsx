import { render, screen } from "@testing-library/react";
import ProductCard from "../ProductCard";

test("renders product title", () => {
  render(
    <ProductCard
      title="Test Product"
      description="Description"
      price="$20"
      rating={4.5}
      stock={true}
      image="/test.jpg"
    />
  );
  expect(screen.getByText("Test Product")).toBeInTheDocument();
});
