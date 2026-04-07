import Glass from "../Glass/Glass";
import { Link, useLocation } from "react-router-dom";
import "./nav.css";

const items = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
  { name: "Brands", path: "/brands" },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <div className="bottom-nav-wrapper">
      <Glass className="bottom-nav">
        <div className="bottom-nav-content">
          {items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`bottom-item ${
                pathname === item.path ? "active" : ""
              }`}
            >
              <span>{item.name}</span>
            </Link>
          ))}
        </div>
      </Glass>
    </div>
  );
}
