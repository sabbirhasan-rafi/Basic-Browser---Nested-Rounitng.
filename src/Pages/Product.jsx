import React from "react";
import { Route, Routes, Link, Outlet } from "react-router-dom";
const Product = () => {
  return (
    <div>
      <div className="shopSection">
        <Link className="lnk" to={"/product/man"}>
          Man
        </Link>
        <Link className="lnk" to={"/product/women"}>
          Women
        </Link>
        <Link className="lnk" to={"/product/kids"}>
          Kids
        </Link>
      </div>
      <Outlet />
    </div>
  );
};

export default Product;
