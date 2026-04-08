import "../styles/BannerCards.css";
import grayton from "../assets/grayton.png";
import hampden from "../assets/hampden.png";
import timex from "../assets/timex.png";

const BannerCards = () => {
  return (
    <div
      className="container row d-flex justify-content-center"
      id="banner-cards-container"
    >
      <div
        className="col-12 col-md-3 d-flex flex-column card-banner text-center gap-3"
        id="new-collection"
      >
        <p className="fw-bold">Nova Coleção</p>
        <img src={grayton} className="cards-image" alt="relogio grayton" />
        <a href="#" className="fw-bold">
          Compre agora
        </a>
      </div>

      <div
        className="col-12 col-md-3 d-flex flex-column card-banner text-center gap-3"
        id="promotion"
      >
        <p className="fw-bold">Promoções</p>
        <img src={hampden} className="cards-image" alt="relogio hampden" />
        <a href="#" className="fw-bold">
          Compre agora
        </a>
      </div>

      <div
        className="col-12 col-md-3 d-flex flex-column card-banner text-center gap-3"
        id="edition-limit"
      >
        <p className="fw-bold">Edição Limitada</p>
        <img src={timex} className="cards-image" alt="relogio timex" />
        <a href="#" className="fw-bold">
          Compre agora
        </a>
      </div>
    </div>
  );
};

export default BannerCards;
