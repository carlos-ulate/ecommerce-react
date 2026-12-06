import { useNavigate } from "react-router";
import ProductContainer from "../../components/product-container/ProductContainer";
import nvidiaImg from "../../assets/images/nvidia-graphic.webp";
import amdImg from "../../assets/images/amd.avif";
import hyperxImg from "../../assets/images/HyperX.jpg";
import intelImg from "../../assets/images/intel.jpg";
import heroImg from "../../assets/images/nexus_forge_gaming_banner.svg";
import heroVideo from "../../assets/videos/blackmyth-banner.mp4";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <div className="title">
        <h1>
          <span className="prev">Nexus For</span>
          <span className="after">ge Gaming</span>
        </h1>
      </div>
      <section className="hero-carousel">
        <div id="head-carousel" className="carousel-slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src={nvidiaImg}
                className="d-block w-100"
                alt="nvidia_graphic"
              />
            </div>
            <div className="carousel-item">
              <img
                src={amdImg}
                className="d-block w-100"
                alt="amd_products"
              />
            </div>
            <div className="carousel-item">
              <img
                src={hyperxImg}
                className="d-block w-100"
                alt="hyperX_products"
              />
            </div>
            <div className="carousel-item">
              <img
                src={intelImg}
                className="d-block w-100"
                alt="intel"
              />
            </div>
            <div className="carousel-phrase">
              <h5>EQUIPA TU ARSENAL</h5>
              <p>
                Monitores de alta tasa de refresco, perifericos custom y el hardware
                que te mantendra en la cima del marcador.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/*video*/}
      <section className=" hero-video-section">
        <div className="hero-video">
          <video
            src={heroVideo}
            alt="banner_video"
            controls
            autoPlay
            muted
            loop
            playsInline
            width="100%"
          />
        </div>
      </section>
      <main>
        <section id="hero">
          <div className="hero-info">
            <h2>BIENVENIDO A LA NUEVA ERA GAMING </h2>
            <p>
              Bienvenidos a la forja del hardware definitivo. Diseñamos ecosistemas
              gaming a medida, desde PCs preensambladas capaces de exprimir cada
              frame, hasta componentes de vanguardia y modificaciones esteticas
              exclusivas.
            </p>
            <p>
              {" "}
              No solo vendemos tecnologia, desatamos el verdadero potencial de tu
              setup.
            </p>
            <p>Cruza la frontera de los graficos en Ultra.</p>
          </div>
          <div id="hero-img-container">
            <img
              className="hero-img"
              src={heroImg}
              alt="hero-img"
            />
          </div>
        </section>
        <section className="product-section">

          <ProductContainer limit={4} sortByStock={true} showViewMore={true} />

        </section>

        {/*seccion de servicios que ofrece la empresa*/}
        <section className="servicios">
          <div className="serv">
            <h2 className="serv-title">Nuestros Servicios</h2>
            <p>
              Nexus no es solo una tienda, tambien puedes encontrar servicios
              especializados y ofrece soluciones tecnicas avanzadas para llevar la
              experiencia de juego al maximo nivel:
            </p>
          </div>
          <div className="serv-container">
            <div className="serv">
              <i className="fa-solid fa-screwdriver-wrench" />
              <h3>Laboratorio de Modding y Personalizacion</h3>
              <p>
                Diseno estetico a medida para computadoras, que incluye pintura
                personalizada, grabado laser, cableado trenzado de autor y diseno de
                sistemas de refrigeracion liquida rigida (custom loops).
              </p>
              <button type="button" className="btn btn-info button-serv" onClick={() => navigate("/contact")}>
                Cotizar
              </button>
            </div>
            <div className="serv">
              <i className="fa-solid fa-desktop" />
              <h3>Optimizacion de Rendimiento Remota (FPS Boost)</h3>
              <p>
                Servicio tecnico digital donde un especialista configura el sistema
                operativo del cliente, optimiza la BIOS, actualiza drivers y realiza
                overclocking seguro para maximizar los fotogramas por segundo en
                juegos competitivos.
              </p>
              <button type="button" className="btn btn-info button-serv" onClick={() => navigate("/contact")}>
                Cotizar
              </button>
            </div>
            <div className="serv">
              <i className="fa-solid fa-wrench" />
              <h3>Mantenimiento Fisico y Diagnostico</h3>
              <p>
                Servicio de limpieza profunda de componentes, eliminacion de polvo,
                cambio de almohadillas termicas y aplicacion de pasta termica de
                metal liquido para reducir temperaturas.
              </p>
              <button type="button" className="btn btn-info button-serv" onClick={() => navigate("/contact")}>
                Cotizar
              </button>
            </div>
            <div className="serv">
              <i className="fa-solid fa-video" />
              <h3>Configuracion y Asesoria para Streamers</h3>
              <p>
                Servicio de consultoria a domicilio o remota para calibrar software
                de transmision (como OBS), configurar capturadoras de video,
                ecualizar el audio del microfono y sincronizar la iluminacion
                ambiental.
              </p>
              <button type="button" className="btn btn-info button-serv" onClick={() => navigate("/contact")}>
                Cotizar
              </button>
            </div>
            <div className="serv">
              <i className="fa-solid fa-star" />
              <h3> Suscripcion "Nexus Elite"</h3>
              <p>
                Membresia premium que otorga a los clientes soporte tecnico
                prioritario 24/7, mantenimiento anual gratuito y acceso exclusivo a
                preventas de hardware de stock limitado.
              </p>
              <button type="button" className="btn btn-info button-serv" onClick={() => navigate("/contact")}>
                Cotizar
              </button>
            </div>
          </div>
        </section>
      </main>
    </>

  )
}
