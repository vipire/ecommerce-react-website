import { Link } from "react-router-dom";
export default function ProductCard({ product }) {
  return (
    <div className="bg-white pb-4 ">
      <img src={product.image} className="size-70" alt="" />
      <div className="p-3">
        <p className="">{product.name}</p>
        <p>${product.price}</p>
        <div className="flex-col">
          <button className="w-l bg-gray-500 mr-2 p-2 cursor-pointer text-white">
            View details
          </button>
          <button className="w-l bg-blue-500 p-2 cursor-pointer text-white">
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
