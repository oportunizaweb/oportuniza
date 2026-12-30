# Oportuniza

Portal de divulgação de oportunidades online: jogos e aplicativos com recompensas, pesquisas remuneradas, carteiras digitais, trabalho online, indicações e criptomoedas.

Site publicado no GitHub Pages: https://oportunizaweb.github.io/oportuniza/

## Tecnologia

HTML5, CSS3 e JavaScript puro, sem backend. Funciona direto no GitHub Pages.

## Estrutura

- `index.html` — página inicial (categorias, destaques, busca e filtro)
- `css/style.css` — estilos principais
- `css/detail.css` — estilos das páginas das plataformas
- `css/offers.css` — estilos da página de ofertas
- `js/platforms.js` — cadastro das plataformas (cartões gerados automaticamente)
- `js/main.js` — destaques, pesquisa e filtros da página inicial
- `js/detail.js` — botões de indicação das páginas individuais
- `js/products.js` — cadastro dos produtos da página de ofertas
- `js/offers.js` — pesquisa e filtros da página de ofertas
- `zbd/`, `prime-opinion/`, `subterra/` — páginas individuais das plataformas
- `modelo/` — modelo para criar a página de uma nova plataforma
- `ofertas/` — página de ofertas de produtos afiliados

## Como adicionar uma plataforma

1. Copie a pasta `modelo/` com o nome da plataforma (ex.: `nova-plataforma/`).
2. Edite o `index.html` trocando nome, categoria, textos e o link de indicação.
3. Cadastre a plataforma em `js/platforms.js` (use `featured: true` para aparecer nos destaques, até 4).

## Como adicionar um produto nas ofertas

Cadastre o produto em `js/products.js` seguindo o modelo comentado no arquivo.

## Transparência

Algumas páginas contêm links de indicação ou de afiliado. Ganhos não são garantidos e cada plataforma possui suas próprias regras.
