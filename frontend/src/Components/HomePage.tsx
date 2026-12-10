import NavBar from "./NavBar";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div>
      <NavBar />
      <h1>Welcome to Thrift Happens</h1>
      <Link to="/browse">Browse our Inventory</Link>
    </div>
  );
}
