import React from "react";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

export default function Layout() {
  return (
    <>
      {/* <Navbar /> */}
      <Navbar>
        <h1>MY navbar</h1>
      </Navbar>
      <div className="container mx-auto min-h-5 max-w-full justify-center items-center">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
