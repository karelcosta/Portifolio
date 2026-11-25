import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Portfólio | Desenvolvimento & criatividade',
  description: 'Um espaço para conhecer meu trabalho, minhas ideias e meus projetos.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
