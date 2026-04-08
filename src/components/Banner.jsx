import "../styles/Banner.css";

import Banner2 from "../assets/banner2.jpg";
import Banner3 from "../assets/banner3.jpg";

const Banner = () => {
  return (
    <div className="container" id="banner-carrousel">
      <div
        id="carouselExampleInterval"
        class="carousel slide"
        data-bs-ride="carousel"
      >
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src={Banner2} class="d-block w-100" alt="Banner 1" />
            <div className="banner-description p-4 text-center">
              <h4>Relógios de Luxo</h4>
              <p>Para você estar pronto em qualquer situação</p>
            </div>
          </div>
          <div class="carousel-item">
            <img src={Banner3} class="d-block w-100" alt="Banner 1" />
            <div className="banner-description p-4 text-center">
              <h4>Linha Importada</h4>
              <p>Conheça os melhores relógios suiços, com pronta entrega</p>
            </div>
          </div>
        </div>
        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleInterval"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleInterval"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
};

export default Banner;
