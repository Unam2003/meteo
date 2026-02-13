import "./App.css";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import MyNav from "./components/MyNav";
import Home from "./components/Home";
import Details from "./components/Details";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const [city, setCity] = useState("Catania");
  return (
    <BrowserRouter>
      <div className="app">
        <MyNav onSearch={setCity} />
        <Routes>
          <Route path="/" element={<Home nomeCittà={city} />} />
          <Route path="/details/:cityAttuale" element={<Details />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
