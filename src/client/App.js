import React from "react";
import { BrowserRouter } from "react-router-dom";

import Header from "./js/views/header";
import Hero from "./js/views/hero";
import About from "./js/views/about";
import Portfolio from "./js/views/portfolio";
import Contact from "./js/views/contact";

import "../client/js/birds";
import "../client/js/script";
import "../client/styles/styles.scss";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Hero />
      <About />
      <Portfolio />
      <Contact />
    </BrowserRouter>
  );
}

export default App;
