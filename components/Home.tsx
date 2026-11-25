'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Header from './Header';
import Banner from './Banner';
import Projects from './Projects';
import { portfolio } from '@/lib/portfolio';

const navigationTabs = [
  { id: 'projects', label: 'Projetos', number: '01' },
  { id: 'about', label: 'Sobre mim', number: '02' },
] as const;

type Tab = (typeof navigationTabs)[number]['id'];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('projects');
  const tabButtons = useRef<(HTMLButtonElement | null)[]>([]);

  function navigateToTab(tab: Tab) {
    setActiveTab(tab);
    document.getElementById('informacoes')?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;

    // As setas alternam entre as duas abas; Home e End selecionam as extremidades.
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowLeft':
        nextIndex = 1 - index;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = navigationTabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveTab(navigationTabs[nextIndex].id);
    tabButtons.current[nextIndex]?.focus();
  }

  return (
    <>
      <Header onNavigate={navigateToTab} />

      <main>
        <Banner />

        <section id="informacoes" className="information">
          <div className="section-nav">
            <span className="section-caption">UM POUCO DO MEU UNIVERSO</span>

            <div role="tablist" aria-label="Conteúdo do portfólio">
              {navigationTabs.map((tab, index) => (
                <button
                  key={tab.id}
                  ref={(element) => {
                    tabButtons.current[index] = element;
                  }}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={activeTab === tab.id}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={activeTab === tab.id ? 0 : -1}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                  <span>{tab.number}</span>
                </button>
              ))}
            </div>

            <span className="nav-arrow" aria-hidden="true">
              ↙
            </span>
          </div>

          <div
            className="content"
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            tabIndex={0}
          >
            {activeTab === 'projects' ? (
              
              <>
                <div className="section-heading">
                  <p className="eyebrow">02 / PROJETOS</p>
                  <h2>
                    Do conceito<br />
                    à experiência.
                  </h2>
                  <p className="muted">
                    Jogos, personagens e experiências em movimento.
                  </p>
                </div>
                <Projects />
              </>
            ) : (
              <>
                <div className="section-heading">
                  <p className="eyebrow">01 / SOBRE MIM</p>
                  <h2>{portfolio.introduction}</h2>
                </div>

                <div className="about-details">
                  <p>{portfolio.about}</p>
                  <div className="interests">
                    <span className="muted">ÁREAS DE INTERESSE</span>
                    {portfolio.interests.map((interest, index) => (
                      <div key={interest}>
                        <span>0{index + 1}</span>
                        {interest}
                        <span>↗</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="placeholder-note">
                  CONTEÚDO DE EXEMPLO — vamos contar a sua história aqui.
                </p>
              </>
            )}
          </div>
        </section>
      </main>

      <footer id="contato">
        <p className="eyebrow">TEM UMA IDEIA EM MENTE?</p>
        <h2>
          Vamos criar<br />
          algo juntos<span>↗</span>
        </h2>
        <p className="muted">Em breve, seus links de contato estarão aqui.</p>
        <div className="footer-bottom">
          <a className="logo" href="#inicio">
            {portfolio.brand}.
          </a>
          <span>© {portfolio.year} · Feito com intenção.</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </footer>
    </>
  );
}
