import "../styles/NavBar.css";

const NavBar = () => {
  return (
    <div className="container-fluid" id="navbar-container">
      <nav class="navbar navbar-expand-lg">
        <div class="container-fluid d-flex justify-content-end me-4">
          <button
            class="navbar-toggler "
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div class="navbar-nav text-center">
              <a
                class="nav-link fw-bold text-uppercase active"
                aria-current="page"
                href="#"
              >
                Home
              </a>
              <a class="nav-link fw-bold text-uppercase" href="#">
                Produtos
              </a>
              <a class="nav-link fw-bold text-uppercase" href="#">
                Promoções
              </a>
              <a class="nav-link fw-bold text-uppercase " href="#">
                Blog
              </a>
              <a class="nav-link fw-bold text-uppercase " href="#">
                Contato
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
