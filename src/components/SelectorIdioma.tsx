export function idiomaActual(): "es" | "en" {
  const m = document.cookie.match(/googtrans=\/es\/(\w+)/);
  return m && m[1] === "en" ? "en" : "es";
}

function cambiarIdioma(idioma: "es" | "en") {
  const host = window.location.hostname;
  const vencida = "expires=Thu, 01 Jan 1970 00:00:00 GMT";

  // Borra la traducción anterior
  document.cookie = `googtrans=; ${vencida}; path=/`;
  document.cookie = `googtrans=; ${vencida}; path=/; domain=${host}`;
  document.cookie = `googtrans=; ${vencida}; path=/; domain=.${host}`;

  // Guarda el idioma nuevo (español es el original, no necesita cookie)
  if (idioma === "en") {
    document.cookie = "googtrans=/es/en; path=/";
    document.cookie = `googtrans=/es/en; path=/; domain=${host}`;
  }

  window.location.reload();
}

function SelectorIdioma() {
  const actual = idiomaActual();

  return (
    <div className="idioma notranslate" translate="no" role="group" aria-label="Idioma / Language">
      <button
        type="button"
        className={actual === "es" ? "is-activo" : ""}
        onClick={() => actual !== "es" && cambiarIdioma("es")}
        aria-pressed={actual === "es"}
      >
        ES
      </button>
      <button
        type="button"
        className={actual === "en" ? "is-activo" : ""}
        onClick={() => actual !== "en" && cambiarIdioma("en")}
        aria-pressed={actual === "en"}
      >
        EN
      </button>
    </div>
  );
}

export default SelectorIdioma;