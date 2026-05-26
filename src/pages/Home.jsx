import { getProducts } from "../data/Products";
import ProductCard from "../components/ProductCard";
export default function Home() {
  const Products = getProducts();
  return (
    <div className="bg-gray-200 ">
      <div className="text-center p-30">
        <h3 className="text-5xl">Welcome to Shophub</h3>
        <p>Discover amazing products at great price</p>
      </div>
      <div className="max-w-7xl m-auto flex-col justify-center boder">
        <h1 className="">Our products</h1>
        <div className="flex flex-wrap gap-5 justify-center">
          {Products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
