import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="flex gap-10 justify-between p-4 border">
        <Link to="/" className="font-mono font-extrabold text-2xl ">
          Shophub
        </Link>
        <div className="flex gap-10">
          <Link to="/" className="">
            Home
          </Link>
          <Link to="/checkout">Cart</Link>
        </div>
        <div className="flex gap-2">
          <Link to="/auth" className="bg-gray-500 text-white p-2 ">
            Login
          </Link>
          <Link to="/auth" className="bg-blue-600 text-white p-2">
            Signup
          </Link>
        </div>
      </div>
    </nav>
  );
}
