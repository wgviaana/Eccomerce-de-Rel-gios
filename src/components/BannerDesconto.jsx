import "../styles/BannerDesconto.css";
import nacre from "../assets/nacre.png";

const BannerDesconto = () => {
  return (
    <div
      className="container-fluid row pt-5 pb-5 ps-3 pe-3"
      id="banner-desconto"
    >
      <div className="col-12 col-md-8 description-desconto text-center d-flex flex-column justify-content-center align-items-center">
        <h5 className="title-colors fw-bold text-uppercase pb-3">
          Desconto de até 25%
        </h5>
        <h1 className="text-uppercase fw-bold pb-3">Relógio X</h1>
        <p className="parag-gray pb-3">
          Presenteie o seu amor com este relógio luxuoso
        </p>
        <button class="btn btn-site" type="submit">
          Compre agora
        </button>
      </div>
      <div className="col-12 col-md-4 image-desconto">
        <img src={nacre} alt="Relógio nacre" />
      </div>
    </div>
  );
};

export default BannerDesconto;
