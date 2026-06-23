import { useState } from "react";
import Loja from "./pages/Loja.jsx";
import Admin from "./pages/Admin.jsx";

export default function App() {
  const [pagina, setPagina] = useState("loja");

  return (
    <>
      <header className="site-header">
        <div className="container">
          <div className="logo">
            Poções &amp; Soluções <span>· React</span>
          </div>
          <nav className="nav">
            <a href="#" onClick={() => setPagina("loja")}>
              Loja
            </a>
            <a href="#" onClick={() => setPagina("admin")}>
              Administração
            </a>
          </nav>
        </div>
      </header>

      {pagina === "loja" ? <Loja /> : <Admin />}
    </>
  );
}
