import Glass from "../Glass/Glass";
import { Link, useLocation } from "react-router-dom";
import "./nav.css";

const items = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
  { name: "Brands", path: "/brands" },
];

export default function TopNav() {
  const { pathname } = useLocation();

  return (
    <div className="top-nav-wrapper">
      <Glass className="top-nav">
        <div className="nav-content">
          <div className="logo">HiEnterprises™</div>

          <div className="nav-items">
            {items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${pathname === item.path ? "active" : ""}`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </Glass>
    </div>
  );
}
