// src/components/Layout.jsx
import React from "react";
import Header from "./Header";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Header />
      <div>
        {" "}
        {/* espace pour le header */}
        <Outlet /> {/* ici s’affichent les pages enfants */}
      </div>
    </>
  );
}
