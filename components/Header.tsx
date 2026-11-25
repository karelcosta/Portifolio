import { portfolio } from '@/lib/portfolio';

type HeaderProps = {
  onNavigate: (tab: 'about' | 'projects') => void;
};

export default function Header({ onNavigate }: HeaderProps) {
  return (
    <header className="header">
      <a href="#inicio" className="logo" aria-label="Voltar ao início">
        {portfolio.brand}<span>.</span>
      </a>
      <nav aria-label="Navegação principal">
        {/* <button onClick={() => onNavigate('projects')}>Projetos</button>
        <button onClick={() => onNavigate('about')}>Sobre mim</button> */}
        <a className="contact" href="#contato">
          Vamos conversar <span>↗</span>
        </a>
      </nav>
    </header>
  );
}