"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // sticky nav state
    const nav = document.getElementById("nav");
    const onScroll = () =>
      nav?.classList.toggle("scrolled", window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // scroll reveal
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    document
      .querySelectorAll<HTMLElement>(".reveal:not(.in)")
      .forEach((el) => io.observe(el));

    // pointer glow on project cards
    const cards = document.querySelectorAll<HTMLElement>("[data-tilt]");
    const handlers: Array<[HTMLElement, (ev: PointerEvent) => void]> = [];
    cards.forEach((card) => {
      const move = (ev: PointerEvent) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty(
          "--mx",
          ((ev.clientX - r.left) / r.width) * 100 + "%"
        );
      };
      card.addEventListener("pointermove", move);
      handlers.push([card, move]);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      handlers.forEach(([card, move]) =>
        card.removeEventListener("pointermove", move)
      );
    };
  }, []);

  return (
    <>
      {/* NAV */}
      <nav id="nav">
        <a className="brand" href="#top">
          JOCOBI<b>.</b>
        </a>
        <div className="links">
          <a className="nav-mobile-hide" href="#proyectos">
            Proyectos
          </a>
          <a className="nav-mobile-hide" href="#ia">
            IA · Huerto
          </a>
          <a className="nav-mobile-hide" href="#experiencia">
            Experiencia
          </a>
          <a className="nav-mobile-hide" href="#stack">
            Stack
          </a>
          <a className="cta" href="#contacto">
            Contacto
          </a>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero" id="top">
        <div className="wrap">
          <h1 className="reveal in">
            Alexander<span className="l2">Jocobi.</span>
          </h1>
          <div className="role reveal d1 in">Software Engineer · Full-Stack</div>
          <p className="lead reveal d2 in">
            Diseño y construyo productos completos, de la{" "}
            <b className="hl">arquitectura</b> al <b className="hl">detalle final</b>:
            plataformas, juegos e integraciones pensados para que la gente
            realmente los use.
          </p>
          <div className="actions reveal d3 in">
            <a className="btn primary" href="#proyectos">
              Ver proyectos →
            </a>
            <a className="btn" href="#contacto">
              Hablemos
            </a>
          </div>
        </div>

        <div className="strip" aria-hidden="true">
          <div className="track">
            <span>NEXT.JS</span><span>·</span><span>TYPESCRIPT</span><span>·</span><span>REACT</span><span>·</span><span>THREE.JS</span><span>·</span><span><b>FEATURE-SLICED DESIGN</b></span><span>·</span><span>NODE</span><span>·</span><span>POSTGRES</span><span>·</span><span>WEBSOCKETS</span><span>·</span><span>·</span><span>Modelos de IA</span><span>·</span>
            <span>NEXT.JS</span><span>·</span><span>TYPESCRIPT</span><span>·</span><span>REACT</span><span>·</span><span>THREE.JS</span><span>·</span><span><b>FEATURE-SLICED DESIGN</b></span><span>·</span><span>NODE</span><span>·</span><span>POSTGRES</span><span>·</span><span>WEBSOCKETS</span><span>·</span><span>·</span><span>Modelos de IA</span><span>·</span>
          </div>
        </div>
      </header>

      {/* PROYECTOS */}
      <section id="proyectos">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="num">01</span>
            <h2>Proyectos seleccionados</h2>
            <span className="tail">cuatro de los que más enseñan</span>
          </div>

          <article className="proj reveal" data-tilt>
            <div>
              <div className="tag-line green">PROYECTO 001 / PLATAFORMA</div>
              <h3>TalachaStats</h3>
              <p className="desc">
                Plataforma de identidad digital y estadísticas para el fútbol
                amateur. Perfiles de jugador, partidos y métricas que le dan
                estructura al juego: de un marcador improvisado a un historial
                que vale la pena conservar.
              </p>
              <div className="chips">
                <span className="chip solid">Next.js</span>
                <span className="chip">TypeScript</span>
                <span className="chip">Feature-Sliced Design</span>
                <span className="chip">PostgreSQL</span>
              </div>
              <a
                className="proj-link"
                href="https://www.talachastats.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver demo en vivo ↗
              </a>
            </div>
            <div className="stats">
              <div className="stat">
                <div className="big accent">100</div>
                <div className="lbl">JUGADORES</div>
              </div>
              <div className="vline"></div>
              <div className="stat">
                <div className="big green">318</div>
                <div className="lbl">PARTIDOS</div>
              </div>
            </div>
          </article>

          <article className="proj reveal" data-tilt>
            <div>
              <div className="tag-line accent">
                PROYECTO 002 / MONOREPO PERSONAL
              </div>
              <h3>Jocobi Hub</h3>
              <p className="desc">
                Monorepo personal que centraliza y gamifica distintas áreas de mi
                vida: finanzas, salud y desarrollo en un solo sistema. Módulos
                independientes —incluido el huerto con visión por IA— sobre una
                arquitectura compartida, con métricas reales.
              </p>
              <div className="chips">
                <span className="chip solid">Monorepo</span>
                <span className="chip">React</span>
                <span className="chip">Node</span>
                <span className="chip green">IA</span>
              </div>
              <span className="proj-private">Proyecto personal · privado</span>
            </div>
            <div className="stats">
              <div className="stat">
                <div className="big accent">6</div>
                <div className="lbl">MÓDULOS</div>
              </div>
              <div className="vline"></div>
              <div className="stat">
                <div className="big green">1</div>
                <div className="lbl">VIDA, ORDENADA</div>
              </div>
            </div>
          </article>

          <article className="proj reveal" data-tilt>
            <div>
              <div className="tag-line green">
                PROYECTO 003 / JUEGO MULTIJUGADOR
              </div>
              <h3>4 Amigos</h3>
              <p className="desc">
                Juego de cartas multijugador en 3D y web, inspirado en
                Shithead/Palace. Renderizado 3D en el navegador, sincronización en
                tiempo real entre jugadores y una lógica de turnos sólida: toda la
                experiencia de un juego de mesa, sin instalar nada.
              </p>
              <div className="chips">
                <span className="chip solid">Three.js</span>
                <span className="chip">WebSockets</span>
                <span className="chip">React</span>
                <span className="chip">Multijugador</span>
              </div>
              <a
                className="proj-link"
                href="https://4amigos-server.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Jugar demo ↗
              </a>
            </div>
            <div className="stats">
              <div className="stat">
                <div className="big accent">3D</div>
                <div className="lbl">EN EL NAVEGADOR</div>
              </div>
              <div className="vline"></div>
              <div className="stat">
                <div className="big green">RT</div>
                <div className="lbl">TIEMPO REAL</div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <div className="wrap">
        <div className="divider"></div>
      </div>

      {/* IA HUERTO */}
      <section id="ia">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="num">02</span>
            <h2>IA aplicada · Módulo Huerto</h2>
            <span className="tail">visión por computadora, no chatbots</span>
          </div>

          <div className="ai reveal">
            <span className="badge">
              <span className="dot"></span>RECONOCIMIENTO POR IMAGEN
            </span>
            <h3>
              Tomas una foto. La IA reconoce la planta y te devuelve sus cuidados
              especiales.
            </h3>
            <p className="sub">
              Dentro de <b>Jocobi Hub</b>, el módulo de huerto usa{" "}
              <b>visión por computadora</b> para identificar cada planta a partir
              de una foto y generar al instante su ficha de cuidados: riego, luz,
              temperatura y alertas. Aquí la IA no escribe código:{" "}
              <b>resuelve un problema concreto del usuario</b>.
            </p>

            <div className="flow">
              <div className="step">
                <div className="n">01</div>
                <div className="t">📷 Foto</div>
                <div className="d">
                  El usuario fotografía la planta desde la app del huerto. Sin
                  formularios ni búsquedas manuales.
                </div>
                <span className="arrow">→</span>
              </div>
              <div className="step">
                <div className="n">02</div>
                <div className="t">🧠 IA reconoce</div>
                <div className="d">
                  El modelo de visión clasifica la especie y estima un nivel de
                  confianza en milisegundos.
                </div>
                <span className="arrow">→</span>
              </div>
              <div className="step">
                <div className="n">03</div>
                <div className="t">🌱 Ficha de cuidados</div>
                <div className="d">
                  Se devuelve la planta identificada con sus cuidados especiales y
                  alertas personalizadas.
                </div>
              </div>
            </div>

            <div className="scanner">
              <div className="demo">
                {/* Coloca el archivo en public/reconocimiento-IA.mp4 */}
                <video
                  className="demo-video"
                  src="/reconocimiento-IA.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                />
                <span className="demo-tag">● DEMO · RECONOCIMIENTO POR IA</span>
              </div>

              <div className="card-out">
                <div className="id">
                  <div>
                    <div className="name">Uva</div>
                    <div className="sci">Vitis vinifera</div>
                  </div>
                  <div className="conf">98% match</div>
                </div>
                <div className="care">
                  <div className="row">
                    <div className="ic">💧</div>
                    <div className="meta">
                      <div className="k">Riego</div>
                      <div className="v">Cada 10 días · mantener húmedo</div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="ic">☀️</div>
                    <div className="meta">
                      <div className="k">Luz</div>
                      <div className="v">Sol directo · 6–8 h al día</div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="ic">🌡️</div>
                    <div className="meta">
                      <div className="k">Temperatura</div>
                      <div className="v">18–27 °C · sensible al frío</div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="ic">⚠️</div>
                    <div className="meta">
                      <div className="k">Cuidado especial</div>
                      <div className="v">Pellizcar flores para más hojas</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCIA */}
      <section id="experiencia">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="num">03</span>
            <h2>Experiencia profesional</h2>
            <span className="tail">5+ años · automatización, IA y equipo</span>
          </div>

          <div className="xp">
            <div className="xp-item cur reveal">
              <div className="xp-head">
                <span className="xp-co">RSI México</span>
                <span className="xp-role">Desarrollador Full-Stack</span>
                <span className="xp-date">2026</span>
              </div>
              <p>
                Automaticé el embudo de ventas integrando{" "}
                <b className="hl">n8n con modelos de IA</b> para procesar los
                correos entrantes. El sistema perfila a los prospectos —tamaño de
                empresa y giro— y entrega datos estructurados a los vendedores,
                mejorando la preparación y las probabilidades de cierre.
              </p>
              <div className="xp-tags">
                <span className="chip solid">Automatización</span>
                <span className="chip green">IA · NLP</span>
                <span className="chip">n8n</span>
              </div>
            </div>

            <div className="xp-item reveal d1">
              <div className="xp-head">
                <span className="xp-co">G-Global</span>
                <span className="xp-role">Desarrollador Full-Stack</span>
                <span className="xp-date">2020 — 2025</span>
              </div>
              <p>
                Diseñé e implementé un <b className="hl">motor de IA con RAG</b>{" "}
                sobre documentos indexados para automatizar la búsqueda de
                fracciones arancelarias y la generación de reportes operativos.
                Reduje el <b className="hl">tiempo de despliegue un 50%</b> (de 20
                a 10 min) y <b className="hl">lideré un equipo de 3
                  desarrolladores</b>, trabajando de forma transversal con Producto,
                Diseño y QA.
              </p>
              <div className="xp-tags">
                <span className="chip green">IA · RAG</span>
                <span className="chip solid">Automatización</span>
                <span className="chip">Liderazgo de equipo</span>
                <span className="chip">CI/CD −50%</span>
              </div>
            </div>

            <div className="xp-item reveal d2">
              <div className="xp-head">
                <span className="xp-co">Grupo Óptima</span>
                <span className="xp-role">Desarrollador Full-Stack</span>
                <span className="xp-date">2022</span>
              </div>
              <p>
                Diseñé y desarrollé el MVP de un sistema de cotizaciones de
                automóviles, llevándolo del concepto a un producto funcional.
              </p>
              <div className="xp-tags">
                <span className="chip">MVP</span>
                <span className="chip">Producto</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="divider"></div>
      </div>

      {/* STACK / ABOUT */}
      <section id="stack">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="num">04</span>
            <h2>Cómo trabajo</h2>
            <span className="tail">estructura cruda · señal orgánica</span>
          </div>
          <div className="grid2">
            <div className="panel reveal">
              <h4>Filosofía</h4>
              <p>
                Código claro y arquitectura por features (Feature-Sliced Design)
                para que los proyectos escalen sin romperse. Pero el objetivo
                nunca es el código en sí: es que el producto se sienta cuidado y
                resuelva algo real para quien lo usa.
              </p>
            </div>
            <div className="panel reveal d1">
              <h4>Stack principal</h4>
              <div className="stacklist">
                <span className="chip">TypeScript</span>
                <span className="chip">Next.js</span>
                <span className="chip">React</span>
                <span className="chip">NestJS</span>
                <span className="chip">Node</span>
                <span className="chip">Python</span>
                <span className="chip green">RAG · NLP</span>
                <span className="chip green">n8n</span>
                <span className="chip">Three.js</span>
                <span className="chip">Prisma · GraphQL</span>
                <span className="chip">Docker · AWS</span>
                <span className="chip">Monorepos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contacto">
        <div className="wrap">
          <div className="reveal">
            <span className="kicker">DISPONIBLE PARA NUEVOS PROYECTOS</span>
            <h2>
              Construyamos algo
              <br />
              <span className="accent">juntos.</span>
            </h2>
            <p>
              ¿Tienes una vacante o un proyecto en mente? El mejor canal es el
              correo. Suelo responder rápido.
            </p>
            <div className="links">
              <a className="btn primary" href="mailto:adalbertojocobi@gmail.com">
                ✉ adalbertojocobi@gmail.com
              </a>
              <a
                className="btn"
                href="https://github.com/Jocobii"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                className="btn"
                href="https://www.linkedin.com/in/alexander-jocobi/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span className="mono">JOCOBI · SOFTWARE ENGINEER © 2026</span>
        </div>
      </footer>
    </>
  );
}
