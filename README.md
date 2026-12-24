# Portfólio de Carlos William

Site estático com três projetos em destaque e um catálogo pesquisável dos repositórios públicos de [@carloswilliam342](https://github.com/carloswilliam342). O catálogo carrega a cópia inicial de `projects.js` e consulta a API pública do GitHub ao abrir a página. Se a consulta falhar ou atingir o limite da API, o visitante ainda pode explorar a cópia inicial.

## Prévia local

Abra `index.html` no navegador. O site funciona sem instalação, compilação ou chaves de API.

## Publicação no GitHub Pages

1. Envie os arquivos do site para a raiz da branch `main` de um repositório público. Para publicar em `https://carloswilliam342.github.io/`, o repositório precisa se chamar `carloswilliam342.github.io`.
2. No GitHub, abra **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e `/(root)` e salve.
3. Quando a implantação terminar, abra o endereço exibido em **Settings → Pages**.

Os caminhos relativos permitem publicar também no endereço de um repositório de projeto. Consulte o [guia oficial do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Personalização

- `index.html` contém a apresentação e os links do perfil.
- `app.js` contém a seleção de destaques, os textos e o mapa `projectMedia`, que associa repositórios a prints e endereços públicos conferidos.
- `projects.js` contém a cópia inicial dos metadados públicos. A consulta ao GitHub traz os repositórios novos sem exigir uma nova publicação do site.
- `styles.css` define o visual e `assets/prints/` guarda as capturas reais, incluindo interfaces locais, saídas de terminal, gráficos e materiais dos repositórios. Os cartões ganham a ação **Testar ao vivo** quando o mapa contém um endereço publicado para o projeto.
