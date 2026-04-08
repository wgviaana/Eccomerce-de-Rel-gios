import "../styles/Novidades.css";
import citizen from "../assets/citizen.png";
import nacre from "../assets/nacre.png";
import bombfrog from "../assets/bombfrog.png";
import thirteen from "../assets/thirteen.png";
import timex from "../assets/timex.png";
import hampden from "../assets/hampden.png";

const Novidades = () => {
  return (
    <div className="container mt-4" id="novidades-container">
      <h1 className="fw-bold title-colors title-novidades">Novidades</h1>

      <div className="row mt-4">
        <div
          className="col-12 col-md-3 p-4 d-flex justify-content-center align-items-center flex-column"
          id="novidades-description"
        >
          <p className="parag-gray">Os melhores</p>
          <h1 className="text-uppercase fw-bold products-title">Relógios</h1>
          <p className="parag-gold">Pelos melhores preços</p>
        </div>

        <div className="col-12 col-md-9 row" id="novidades-products">
          <div className="col-12 col-md-4 card-product d-flex justify-content-center align-items-center flex-column">
            <img
              src={citizen}
              className="image-product pb-2"
              alt="Relógio citizen"
            />
            <p className="pb-2">Citizen</p>
            <p className="parag-gold pb-2 fw-bold">R$299.99</p>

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
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Iure exercitationem dolor sint animi ab blanditiis magni
                    ducimus explicabo reiciendis, quae provident aspernatur
                    facere minima asperiores enim odit nemo. Non, dolores!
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

          <div className="col-12 col-md-4 card-product d-flex justify-content-center align-items-center flex-column">
            <img
              src={hampden}
              className="image-product pb-2"
              alt="Relógio hampden"
            />
            <p className="pb-2">Hampden</p>
            <p className="parag-gold pb-2 fw-bold">R$299.99</p>

            <button
              type="button"
              class="btn best-detalhe fw-bold"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal5"
            >
              Detalhes
            </button>

            <div
              class="modal fade"
              id="exampleModal5"
              tabindex="-1"
              aria-labelledby="exampleModalLabel"
              aria-hidden="true"
            >
              <div class="modal-dialog">
                <div class="modal-content">
                  <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">
                      Hampden
                    </h1>
                    <button
                      type="button"
                      class="btn-close"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                    ></button>
                  </div>
                  <div class="modal-body">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Iure exercitationem dolor sint animi ab blanditiis magni
                    ducimus explicabo reiciendis, quae provident aspernatur
                    facere minima asperiores enim odit nemo. Non, dolores!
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

          <div className="col-12 col-md-4 card-product d-flex justify-content-center align-items-center flex-column">
            <img
              src={nacre}
              className="image-product pb-2"
              alt="Relógio nacre"
            />
            <p className="pb-2">Nacre</p>
            <p className="parag-gold pb-2 fw-bold">R$299.99</p>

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
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Iure exercitationem dolor sint animi ab blanditiis magni
                    ducimus explicabo reiciendis, quae provident aspernatur
                    facere minima asperiores enim odit nemo. Non, dolores!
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

          <div className="col-12 col-md-4 card-product d-flex justify-content-center align-items-center flex-column">
            <img
              src={bombfrog}
              className="image-product pb-2"
              alt="Relógio bombfrog"
            />
            <p className="pb-2">Bombfrog</p>
            <p className="parag-gold pb-2 fw-bold">R$299.99</p>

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
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Iure exercitationem dolor sint animi ab blanditiis magni
                    ducimus explicabo reiciendis, quae provident aspernatur
                    facere minima asperiores enim odit nemo. Non, dolores!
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

          <div className="col-12 col-md-4 card-product d-flex justify-content-center align-items-center flex-column">
            <img
              src={thirteen}
              className="image-product pb-2"
              alt="Relógio thirteen"
            />
            <p className="pb-2">Thirteen</p>
            <p className="parag-gold pb-2 fw-bold">R$299.99</p>

            <button
              type="button"
              class="btn best-detalhe fw-bold"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal6"
            >
              Detalhes
            </button>

            <div
              class="modal fade"
              id="exampleModal6"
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
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Iure exercitationem dolor sint animi ab blanditiis magni
                    ducimus explicabo reiciendis, quae provident aspernatur
                    facere minima asperiores enim odit nemo. Non, dolores!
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

          <div className="col-12 col-md-4 card-product d-flex justify-content-center align-items-center flex-column">
            <img
              src={timex}
              className="image-product pb-2"
              alt="Relógio timex"
            />
            <p className="pb-2">Timex</p>
            <p className="parag-gold pb-2 fw-bold">R$299.99</p>

            <button
              type="button"
              class="btn best-detalhe fw-bold"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal7"
            >
              Detalhes
            </button>

            <div
              class="modal fade"
              id="exampleModal7"
              tabindex="-1"
              aria-labelledby="exampleModalLabel"
              aria-hidden="true"
            >
              <div class="modal-dialog">
                <div class="modal-content">
                  <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">
                      Timex
                    </h1>
                    <button
                      type="button"
                      class="btn-close"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                    ></button>
                  </div>
                  <div class="modal-body">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Iure exercitationem dolor sint animi ab blanditiis magni
                    ducimus explicabo reiciendis, quae provident aspernatur
                    facere minima asperiores enim odit nemo. Non, dolores!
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
    </div>
  );
};

export default Novidades;
