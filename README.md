# Oportuniza

**Conheça plataformas, descubra oportunidades e explore novas possibilidades na internet.**

O Oportuniza é um portal informativo que apresenta plataformas digitais relacionadas a jogos, pesquisas remuneradas, carteiras digitais, trabalho online e outras oportunidades disponíveis na internet.

O objetivo é ajudar os visitantes a conhecerem essas plataformas, entenderem como funcionam e encontrarem seus respectivos sites oficiais.

## 🌐 Acesse o site

[https://oportunizaweb.github.io/oportuniza/](https://oportunizaweb.github.io/oportuniza/)

## 📌 Sobre o projeto

O Oportuniza funciona como um catálogo informativo de plataformas digitais.

O visitante pode:

- Conhecer diferentes plataformas.
- Consultar informações sobre cada serviço.
- Pesquisar e filtrar categorias.
- Acessar os sites das plataformas.
- Utilizar links de indicação quando disponíveis.

**O portal não exige cadastro ou login.** Não possui contas de usuários nem sistema próprio de pagamentos.

## 📂 Estrutura do projeto:

```text
oportuniza/
│
├── index.html
│
├── css/
│   ├── style.css
│   └── detail.css
│
├── js/
│   ├── platforms.js
│   ├── main.js
│   └── detail.js
│
├── zbd/
│   └── index.html
│
├── prime-opinion/
│   └── index.html
│
├── modelo/
│   └── index.html
│
└── README.md
```

## 🧩 Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- GitHub Pages

O projeto é estático e não necessita de banco de dados ou servidor próprio.

## ➕ Como adicionar uma nova plataforma

1. Copie a pasta `modelo`.
2. Crie uma nova pasta com o nome da plataforma.
3. Coloque nela uma cópia do arquivo `index.html`.
4. Substitua os textos de exemplo pelas informações da plataforma.
5. Configure seu link de indicação no atributo `data-referral-link`.
6. Adicione um card correspondente na página principal (`index.html`).
7. Configure a categoria e os demais dados do card.
8. Salve as alterações no GitHub.

Exemplo de organização:

```text
oportuniza/
├── mistplay/
│   └── index.html
```

## 🔗 Links de indicação

Algumas páginas podem conter links de indicação.

Esses links permitem que o Oportuniza receba benefícios quando um visitante se cadastra ou participa de uma plataforma, conforme as regras do respectivo programa.

Os links devem ser configurados individualmente e precisam ser válidos.

## ⚠️ Transparência

O Oportuniza não garante ganhos financeiros.

Cada plataforma possui suas próprias regras, condições, requisitos de participação e formas de recompensa.

Antes de participar, recomendamos consultar os termos e condições diretamente no site oficial de cada serviço.

A presença de uma plataforma no Oportuniza não significa que exista parceria comercial ou endosso oficial, salvo quando isso for informado expressamente.

## 🚀 Publicação no GitHub Pages

Para publicar ou atualizar o site:

1. Acesse o repositório no GitHub.
2. Entre em **Settings**.
3. No menu lateral, selecione **Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main`.
6. Selecione a pasta `/(root)`.
7. Clique em **Save**.

Após a publicação, o site ficará disponível em:

https://oportunizaweb.github.io/oportuniza/

As alterações feitas no repositório serão publicadas automaticamente após o processamento do GitHub Pages.

## 📄 Licença e utilização

Projeto desenvolvido para divulgação informativa de plataformas digitais.

Marcas, nomes e logotipos apresentados pertencem aos seus respectivos proprietários.
