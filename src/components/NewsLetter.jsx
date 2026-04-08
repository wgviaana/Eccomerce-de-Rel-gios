import "../styles/NewsLetter.css";

const NewsLetter = () => {
  return (
    <div
      className="container mt-5 d-flex flex-column justify-content-center align-items-center"
      id="news-letter-container"
    >
      <p className="mb-3">Se inscreva na nossa Newsletter:</p>

      <form
        class="d-flex align-items-center gap-2 p-3"
        role="search"
        id="search-newsletter"
      >
        <i class="bi bi-envelope parag-gold"></i>
        <input
          class="form-control me-2"
          type="search"
          placeholder="Busque o seu relógio..."
          aria-label="Search"
        />
        <button class="btn btn-site" type="submit">
          Enviar
        </button>
      </form>

      <ul className="list-newsletter d-flex gap-5 mt-4">
        <li>
          <a href="#">
            <i class="bi bi-facebook list-gray"></i>
          </a>
        </li>
        <li>
          <a href="#">
            <i class="bi bi-twitter-x list-gray"></i>
          </a>
        </li>
        <li>
          <a href="#">
            <i class="bi bi-instagram list-gray"></i>
          </a>
        </li>
        <li>
          <a href="#">
            <i class="bi bi-youtube list-gray"></i>
          </a>
        </li>
      </ul>
    </div>
  );
};

export default NewsLetter;
