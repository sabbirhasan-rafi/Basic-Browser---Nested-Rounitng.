import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import NotFound from "./Pages/NotFound";
import Product from "./Pages/Product";
import Man from "./Pages/Man";
import Women from "./Pages/Women";
import Kids from "./Pages/Kids";

const App = () => {
  return (
    <div>
      <div className="navbar">
        <h1>
          Shadow <span>Code</span>
        </h1>
        <div className="links">
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to={"/product"}>Product</Link>
        </div>
      </div>

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product" element={<Product />}>
          <Route path="man" element={<Man />} />
          <Route path="women" element={<Women />} />
          <Route path="kids" element={<Kids />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
