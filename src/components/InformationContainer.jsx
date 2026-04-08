import "../styles/InformationContainer.css";
import insta1 from "../assets/insta1.jpg";
import insta2 from "../assets/insta2.jpg";
import insta3 from "../assets/insta3.jpg";
import insta4 from "../assets/insta4.jpg";
import insta5 from "../assets/insta5.jpg";
import insta6 from "../assets/insta6.jpg";

const InformationContainer = () => {
  return (
    <div className="container-fluid information-container">
      <div className="info-image row">
        <div className="col-12 col-md-2 box-image">
          <img src={insta1} className="img-info" alt="Foto do relogio" />
        </div>
        <div className="col-12 col-md-2 box-image">
          <img src={insta2} className="img-info" alt="Foto do relogio" />
        </div>
        <div className="col-12 col-md-2 box-image">
          <img src={insta3} className="img-info" alt="Foto do relogio" />
        </div>
        <div className="col-12 col-md-2 box-image">
          <img src={insta4} className="img-info" alt="Foto do relogio" />
        </div>
        <div className="col-12 col-md-2 box-image">
          <img src={insta5} className="img-info" alt="Foto do relogio" />
        </div>
        <div className="col-12 col-md-2 box-image">
          <img src={insta6} className="img-info" alt="Foto do relogio" />
        </div>
      </div>
      <div className="info-descriptions row">
        <div className="col-12 col-md-4 page-info text-center p-4">
          <h2 className="mb-3">Páginas</h2>
          <ul className="list-info">
            <li className="list-gray">Home</li>
            <li className="list-gray">Categorias</li>
            <li className="list-gray">Promoções</li>
            <li className="list-gray">Contatos</li>
          </ul>
        </div>

        <div className="col-12 col-md-4 page-info text-center p-4">
          <h2 className="mb-3">TimeOPiece</h2>
          <p className="parag-gray mb-2">Alguma dúvida? Ligue para nós!</p>
          <p className="parag-gold fone-info fw-bold">
            <span>
              <i class="bi bi-telephone parag-gold"></i>
            </span>{" "}
            (55)99999-5555
          </p>
        </div>

        <div className="col-12 col-md-4 page-info text-center p-4">
          <h2 className="mb-3">Informações</h2>
          <ul className="list-info">
            <li className="list-gray">Política de Privacidade</li>
            <li className="list-gray">Política de Entrega</li>
            <li className="list-gray">Rastreie o seu pedido</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default InformationContainer;
