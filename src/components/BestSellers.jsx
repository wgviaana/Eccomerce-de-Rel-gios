import "../styles/BestSellers.css";
import citizen from "../assets/citizen.png";
import nacre from "../assets/nacre.png";
import bombfrog from "../assets/bombfrog.png";
import thirteen from "../assets/thirteen.png";

const BestSellers = () => {


  return (
    <div className="container mt-5" id="best-sellers-container">
      <h1 className="fw-bold best-title title-colors">Best sellers</h1>
      <div className="container row mt-4">
        <div className="col-12 col-md-3 best-card p-3 text-center d-flex align-items-center justify-content-center  flex-column gap-4">
          <img src={citizen} className="best-image" alt="citizen" />
          <p className="best-title fw-bold">Citizen</p>
          <p className="best-price fw-bold">R$299,99</p>

          <button
            type="button"
            class="btn best-detalhe fw-bold"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal1"
          >
            Detalhes
          </button>

          <div
            class="modal fade"
            id="exampleModal1"
            tabindex="-1"
            aria-labelledby="exampleModalLabel1"
            aria-hidden="true"
          >
            <div class="modal-dialog">
              <div class="modal-content">
                <div class="modal-header">
                  <h1 class="modal-title fs-5" id="exampleModalLabel">
                    Citizen
                  </h1>
                  <button
                    type="button"
                    class="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>
                <div class="modal-body">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure
                  exercitationem dolor sint animi ab blanditiis magni ducimus
                  explicabo reiciendis, quae provident aspernatur facere minima
                  asperiores enim odit nemo. Non, dolores!
                </div>
                <div class="modal-footer">
                  <button
                    type="button"
                    class="btn btn-site"
                    data-bs-dismiss="modal"
                  >
                    Fechar
                  </button>
                  <button type="button" class="btn btn-site">
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button class="btn btn-site" type="submit">
            Compre agora
          </button>
        </div>

        <div className="col-12 col-md-3 best-card p-3 text-center d-flex align-items-center justify-content-center  flex-column gap-4">
          <img src={nacre} className="best-image" alt="nacre" />
          <p className="best-title fw-bold">Nacre</p>
          <p className="best-price fw-bold">R$299,99</p>

          <button
            type="button"
            class="btn best-detalhe fw-bold"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal2"
          >
            Detalhes
          </button>

          <div
            class="modal fade"
            id="exampleModal2"
            tabindex="-1"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
          >
            <div class="modal-dialog">
              <div class="modal-content">
                <div class="modal-header">
                  <h1 class="modal-title fs-5" id="exampleModalLabel">
                    Nacre
                  </h1>
                  <button
                    type="button"
                    class="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>
                <div class="modal-body">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure
                  exercitationem dolor sint animi ab blanditiis magni ducimus
                  explicabo reiciendis, quae provident aspernatur facere minima
                  asperiores enim odit nemo. Non, dolores!
                </div>
                <div class="modal-footer">
                  <button
                    type="button"
                    class="btn btn-site"
                    data-bs-dismiss="modal"
                  >
                    Fechar
                  </button>
                  <button type="button" class="btn btn-site">
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button class="btn btn-site" type="submit">
            Compre agora
          </button>
        </div>

        <div className="col-12 col-md-3 best-card p-3 text-center d-flex align-items-center justify-content-center flex-column gap-4">
          <img src={bombfrog} className="best-image" alt="bombfrog" />
          <p className="best-title fw-bold">Bombfrog</p>
          <p className="best-price fw-bold">R$299,99</p>

          <button
            type="button"
            class="btn best-detalhe fw-bold"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal3"
          >
            Detalhes
          </button>

          <div
            class="modal fade"
            id="exampleModal3"
            tabindex="-1"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
          >
            <div class="modal-dialog">
              <div class="modal-content">
                <div class="modal-header">
                  <h1 class="modal-title fs-5" id="exampleModalLabel">
                    Bombfrog
                  </h1>
                  <button
                    type="button"
                    class="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>
                <div class="modal-body">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure
                  exercitationem dolor sint animi ab blanditiis magni ducimus
                  explicabo reiciendis, quae provident aspernatur facere minima
                  asperiores enim odit nemo. Non, dolores!
                </div>
                <div class="modal-footer">
                  <button
                    type="button"
                    class="btn btn-site"
                    data-bs-dismiss="modal"
                  >
                    Fechar
                  </button>
                  <button type="button" class="btn btn-site">
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button class="btn btn-site" type="submit">
            Compre agora
          </button>
        </div>

        <div className="col-12 col-md-3 best-card p-3 text-center d-flex align-items-center justify-content-center flex-column gap-4">
          <img src={thirteen} className="best-image" alt="thirteen" />
          <p className="best-title fw-bold">Thirteen</p>
          <p className="best-price fw-bold">R$299,99</p>

          <button
            type="button"
            class="btn best-detalhe fw-bold"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal4"
          >
            Detalhes
          </button>

          <div
            class="modal fade"
            id="exampleModal4"
            tabindex="-1"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
          >
            <div class="modal-dialog">
              <div class="modal-content">
                <div class="modal-header">
                  <h1 class="modal-title fs-5" id="exampleModalLabel">
                    Thirteen
                  </h1>
                  <button
                    type="button"
                    class="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>
                <div class="modal-body">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure
                  exercitationem dolor sint animi ab blanditiis magni ducimus
                  explicabo reiciendis, quae provident aspernatur facere minima
                  asperiores enim odit nemo. Non, dolores!
                </div>
                <div class="modal-footer">
                  <button
                    type="button"
                    class="btn btn-site"
                    data-bs-dismiss="modal"
                  >
                    Fechar
                  </button>
                  <button type="button" class="btn btn-site">
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button class="btn btn-site" type="submit">
            Compre agora
          </button>
        </div>
      </div>
    </div>
  );
};

export default BestSellers;
