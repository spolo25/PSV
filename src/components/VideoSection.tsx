
import "./VideoSection.css";

function VideoSection() {
  return (
    
    <section className="video-section">
      <video
      className="video-section"
  style={{
    backgroundImage: "url('/slider/imagen1.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
        
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source
          src="/videos/construccion.mp4"
          type="video/mp4"
        />
        Tu navegador no admite videos.
      </video>
      
      <div className="video-overlay"></div>

      <div className="video-content">
        <p className="video-eyebrow">
          PSV CONSTRUCTORES
        </p>

        <h2>
          Construimos el futuro,
          <br />
          desarrollamos confianza.
        </h2>

        <p className="video-description">
          Ingeniería, construcción y soluciones
          orientadas a crear proyectos de valor.
        </p>

        <a href="/proyectos" className="video-button">
          CONOCE NUESTROS PROYECTOS
        </a>
      </div>
    </section>
  );
}

export default VideoSection;