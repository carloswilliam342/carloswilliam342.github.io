# Portfólio de Carlos William

Site estático com uma seleção de projetos de [@carloswilliam342](https://github.com/carloswilliam342), com destaque para o ERP multi-tenant PROJETAR. A seleção é pesquisável por projeto ou tecnologia.

## Prévia local

Abra `index.html` no navegador. O site funciona sem instalação, compilação ou chaves de API.

## Publicação no GitHub Pages

1. Envie os arquivos do site para a raiz da branch `main` de um repositório público. Para publicar em `https://carloswilliam342.github.io/`, o repositório precisa se chamar `carloswilliam342.github.io`.
2. No GitHub, abra **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e `/(root)` e salve.
3. Quando a implantação terminar, abra o endereço exibido em **Settings → Pages**.

Os caminhos relativos permitem publicar também no endereço de um repositório de projeto. Consulte o [guia oficial do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Personalização

- `index.html` contém a apresentação e os links do perfil.
- `projects.js` define quais projetos aparecem, a ordem da seleção, as capturas e os links públicos. Marque `featured` para incluir um projeto nos destaques. Preencha `repository` somente para um repositório público e `live` para um endereço publicado.
- `app.js` renderiza os cartões e controla a busca, os filtros e os detalhes dos destaques.
- `styles.css` define o visual e `assets/prints/` guarda as capturas reais dos projetos selecionados.
