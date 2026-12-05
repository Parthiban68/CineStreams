import React from "react";
import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import NavBar from "../components/layout/NavBar";
import DetailsPage from "../pages/DetailsPage";
import MoviesPage from "../pages/MoviesPage";
import SeriesPage from "../pages/SeriesPage";
import SeriesDetailsPage from "../pages/SeriesDetailsPage";
import KidsPage from "../pages/KidsPage";
import KidsDetailsPage from "../pages/KidsDetailsPage";
import SeeAllPage from "../pages/SeeAllPage";

const AppRoute = () => {
  return (
    <>
      <NavBar />
      <div id="main-content" className="min-h-screen pt-16 md:pl-[72px] md:pt-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<DetailsPage />} />
          <Route path="/movie" element={<MoviesPage />} />
          <Route path="/series/:id" element={<SeriesDetailsPage />} />
          <Route path="/series" element={<SeriesPage />} />
          <Route path="/kids/:id" element={<KidsDetailsPage />} />
          <Route path="/kids" element={<KidsPage />} />
          <Route path="/seeall/:id" element={<SeeAllPage />} />
        </Routes>
      </div>
    </>
  );
};

export default AppRoute;
