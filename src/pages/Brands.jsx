import Glass from "../components/Glass/Glass";
import "./brands.css";

const brands = [
  {
    name: "HiCard",
    description: "Digital identity platform",
    url: "https://hicard.example.com",
  },
  {
    name: "Harmony",
    description: "Dynamic themed web experience",
    url: "https://harmony.example.com",
  },
];

export default function Brands() {
  return (
    <div className="page">
      <h1>Our Brands</h1>

      <div className="brand-grid">
        {brands.map((brand) => (
          <Glass key={brand.name}>
            <div className="brand-card">
              <h2>{brand.name}</h2>
              <p>{brand.description}</p>

              <a href={brand.url} target="_blank">
                Visit →
              </a>
            </div>
          </Glass>
        ))}
      </div>
    </div>
  );
}
