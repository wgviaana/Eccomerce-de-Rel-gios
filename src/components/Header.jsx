import "../styles/Header.css";
import { useState } from "react";

const Header = ({ dataRelogios }) => {
  const [busca, setBusca] = useState("");

  const filtrarRelogios = dataRelogios.filter((dados) => {
    return dados.name.toLowerCase().includes(busca.toLowerCase());
  });

  return (
    <div className="container-fluid " id="header-container">
      <div className="container row">
        <div
          className="col-12 col-md-3 d-flex align-items-center justify-content-center"
          id="header-title"
        >
          <h2 className="fw-bold">TimePiece</h2>
        </div>

        <div className="col-12 col-md-6 mt-3 mb-4" id="search-header">
          <form
            class="d-flex align-items-center gap-2 p-3"
            role="search"
            id="search-form"
          >
            <i class="bi bi-search"></i>
            <input
              class="form-control me-2"
              type="search"
              placeholder="Busque o seu relógio..."
              aria-label="Search"
              onChange={(e) => setBusca(e.target.value)}
            />
            <button class="btn btn-site" type="submit">
              Pesquisar
            </button>
          </form>

          {filtrarRelogios.map((dados) => (
            <div
              className={
                busca.trim() === ""
                  ? "results-search p-2 d-flex justify-content-around align-items-center hide"
                  : "results-search p-2 d-flex justify-content-around align-items-center"
              }
            >
              <p>{dados.name}</p>
              <img src={dados.img} alt="" />
            </div>
          ))}
        </div>

        <div
          className="col-12 col-md-3 d-flex align-items-center justify-content-center gap-2"
          id="links-header"
        >
          <button type="button" class="btn position-relative">
            <i class="bi bi-person"></i>
            {/* <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              99+
              <span class="visually-hidden">unread messages</span>
            </span> */}
          </button>

          <button type="button" class="btn position-relative">
            <i class="bi bi-heart"></i>
            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              8<span class="visually-hidden">unread messages</span>
            </span>
          </button>

          <button type="button" class="btn position-relative">
            <i class="bi bi-bag"></i>
            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              5<span class="visually-hidden">unread messages</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
