import { portfolio } from '@/lib/portfolio';

export default function Banner() {
  return (
    <section id="inicio" className="banner" aria-labelledby="hero-title">
      {/* Cenário decorativo desenhado com CSS e oculto dos leitores de tela. */}
      <div className="scene" aria-hidden="true">
        <div className="scene-grid" />
        <div className="window window-one">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="portal">
          <span>+</span>
        </div>
        <div className="window window-two">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="floor" />
        <div className="scene-label">SYSTEM / CREATIVE MODE</div>
      </div>

      <div className="hero-copy">
        <p className="eyebrow">{portfolio.role}</p>
        <h1 id="hero-title">PORTFÓLIO</h1>
        <div className="hero-meta">
          <span>{portfolio.name}</span>
          <span>{portfolio.year}</span>
        </div>
      </div>

      <a href="#informacoes" className="explore">
        Role para explorar<span>↓</span>
      </a>
    </section>
  );
}
