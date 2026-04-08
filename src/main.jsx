import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { dataRelogios } from "./data/dataRelogios";

// Importações
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Banner from "./components/Banner";
import BannerCards from "./components/BannerCards";
import BestSellers from "./components/BestSellers";
import BannerDesconto from "./components/BannerDesconto";
import Novidades from "./components/Novidades";
import InformationContainer from "./components/InformationContainer";
import NewsLetter from "./components/NewsLetter";
import Footer from "./components/Footer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Header dataRelogios={dataRelogios} />
    <NavBar />
    <Banner />
    <BannerCards />
    <BestSellers />
    <BannerDesconto />
    <Novidades />
    <InformationContainer />
    <NewsLetter />
    <Footer />
  </StrictMode>,
);
