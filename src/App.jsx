import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation/Navigation";

import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Brands from "./pages/Brands";

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/brands" element={<Brands />} />
      </Routes>
    </BrowserRouter>
  );
}
