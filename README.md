# Portfólio

**Acesse o site: https://karelcosta.github.io/Portifolio/**

Next.js + React + TypeScript, com exportação estática para GitHub Pages.

## Executar

```sh
npm ci
npm run dev
```

Abra http://localhost:3000. Para verificar a versão estática: `npm run build` (saída em `out/`).

## Estrutura

- `components/Home.tsx`: composição principal e troca de abas.
- `components/Header.tsx`: cabeçalho fixo.
- `components/Banner.tsx`: banner de abertura.
- `components/Projects.tsx`: cartões dos projetos e galerias de imagens e vídeos.
- `lib/portfolio.ts`: nome, apresentação e áreas de interesse (atualmente exemplos).
- `lib/projects.ts`: dados dos projetos e montagem dos caminhos de seus arquivos.
- `lib/project-media.json`: arquivos de mídia de cada projeto.
- `app/globals.css`: tema, responsividade e comportamento sticky.

O fundo atual é uma ilustração feita em CSS, inspirada nas cores da referência. Não reproduz a arte do jogo da imagem.

## Como a página funciona

`app/page.tsx` renderiza o componente `Home`. Nele, `activeTab` controla se o
painel mostra a apresentação ou os projetos. Os botões do cabeçalho selecionam
a aba e rolam até a seção de informações. Na barra de abas, as setas, Home e End
também permitem selecionar uma aba e mover o foco pelo teclado.

`Projects` associa cada cartão às mídias cadastradas e exibe a galeria dentro de
um elemento `details`. A imagem de capa é excluída da galeria para evitar repetição.
Os textos ficam em `lib/`, separados dos componentes que montam a interface.

## GitHub Pages

Envie este projeto para a branch `main` do seu repositório. Em Settings → Pages → Build and deployment, selecione **GitHub Actions**. O workflow `.github/workflows/deploy.yml` publica a pasta `out/` e configura automaticamente o caminho do repositório. O projeto não depende de servidor Node na hospedagem.

Personalize os textos antes de publicar. O contato está identificado como pendente até você fornecer seus links.
