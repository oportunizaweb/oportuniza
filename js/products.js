const products = [

    /*
    MODELO PARA CADASTRAR NOVOS PRODUTOS:

    {
        id: "nome-do-produto",
        name: "Nome do produto",
        category: "tecnologia",
        description: "Descrição do produto.",
        price: "R$ 99,90",
        image: "URL_DA_IMAGEM",
        link: "LINK_DE_AFILIADO",
        featured: false
    },

    CATEGORIAS:
    mais-vendidos
    tecnologia
    casa
    moda
    beleza
    games
    */

    {
        id: "tenis-kappa-pulse-rx",
        name: "Tênis Kappa Pulse Rx Unissex Corrida Conforto",
        category: "mais-vendidos",
        description: "Nota 4.7 e mais de 100 mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 119,99",
        image: "https://http2.mlstatic.com/D_Q_NP_2X_736580-MLB110896736891_042026-E-tnis-kappa-pulse-rx-unissex-corrida-conforto.webp",
        link: "https://meli.la/1HuDnVK",
        featured: true
    },
    {
        id: "kit-10-potes-1-litro",
        name: "Kit 10 Potes 1 Litro Transparente Marmita Fitness Bpa Free Tampa Hermética",
        category: "mais-vendidos",
        description: "Nota 4.8 e mais de 100 mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 29,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_845579-MLA99599583170_122025-O.webp",
        link: "https://meli.la/16sgwbk",
        featured: true
    },
    {
        id: "razer-gold-digital-10",
        name: "Razer Gold Digital R$ 10 (Digital)",
        category: "mais-vendidos",
        description: "Nota 4.1 e mais de 100 mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 10,00",
        image: "https://http2.mlstatic.com/D_NQ_NP_622985-MLA86808807244_072025-O.webp",
        link: "https://meli.la/1Uu3p4d",
        featured: true
    },
    {
        id: "kit-6-pares-meias-lupo",
        name: "Kit 6 Pares Meias Lupo Cano Médio Esportivas Academia",
        category: "mais-vendidos",
        description: "Nota 4.8 e mais de 250 mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 58,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_906724-MLB75371075175_032024-O-kit-6-pares-meias-lupo-cano-medio-esportivas-academy.webp",
        link: "https://meli.la/2a8furV",
        featured: true
    },
    {
        id: "pincel-maquiagem-kit-13",
        name: "Pincel Maquiagem Kit 13 Peças Profissional Estojo Esponjas Roxo",
        category: "mais-vendidos",
        description: "Nota 4.5 e mais de 100 mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 35,80",
        image: "https://http2.mlstatic.com/D_NQ_NP_756953-MLA79432505733_092024-O.webp",
        link: "https://meli.la/14xqhMz",
        featured: true
    },
    {
        id: "cesto-roupa-bambu-50l",
        name: "Cesto De Roupa Suja De Bambu Com Tampa E Alças 50 Litros",
        category: "mais-vendidos",
        description: "Nota 4.8 e mais de 100 mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 59,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_644722-MLB72055434387_102023-O.webp",
        link: "https://meli.la/1XGAuQa",
        featured: true
    },
    {
        id: "kit-5-estantes-modulares",
        name: "Kit de 5 Estantes Modulares de Plástico Libery Casa com 5 Prateleiras Preto",
        category: "mais-vendidos",
        description: "Nota 4.6 e mais de 10 mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 56,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_901278-MLA92958499646_092025-O.webp",
        link: "https://meli.la/1xZcgAi",
        featured: true
    },
    {
        id: "kit-10-cuecas-boxer-lupo",
        name: "Kit 10 Cuecas Boxer Lupo Algodão Confortável Box Original",
        category: "mais-vendidos",
        description: "Nota 4.8 e mais de 100 mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 179,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_862316-MLB84465466786_052025-O-kit-10-cuecas-boxer-lupo-algodo-confortavel-box-original.webp",
        link: "https://meli.la/1i8465G",
        featured: true
    },
    {
        id: "cabo-usb-c-turbo-60w",
        name: "Cabo Carregador Usb-c Tipo C Turbo 60w 1m Nylon Trançado Reforçado",
        category: "mais-vendidos",
        description: "Nota 4.9 e mais de 50 mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 19,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_689291-MLA114706968929_072026-O.webp",
        link: "https://meli.la/18CfLei",
        featured: true
    },
    {
        id: "tapete-peludo-200x150",
        name: "Tapete 2,00x1,50 Peludo Felpudo Sala E Quarto Marrom Mesclado",
        category: "mais-vendidos",
        description: "Nota 4.6 e mais de 250 mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 64,16",
        image: "https://http2.mlstatic.com/D_NQ_NP_807514-MLA100005492675_122025-O.webp",
        link: "https://meli.la/1NcPv4V",
        featured: true
    },
    {
        id: "tecnologia-1",
        name: "Fone De Ouvido Bluetooth Headset Regulável Sem Fio Dobrável",
        category: "tecnologia",
        description: "Nota 4.7 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 28,49",
        image: "",
        link: "https://meli.la/21XPhZd",
        featured: false
    },
    {
        id: "tecnologia-2",
        name: "Fone Ouvido Bluetooth 5.1 Wireless Alta Definição Coolmusic",
        category: "tecnologia",
        description: "Nota 4.6 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 24,99",
        image: "",
        link: "https://meli.la/23sKEBk",
        featured: false
    },
    {
        id: "tecnologia-3",
        name: "Fone Bluetooth 5.3 Davely D981 Tws Com Microfone E Bateria 24h",
        category: "tecnologia",
        description: "Nota 4.7 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 24,24",
        image: "",
        link: "https://meli.la/1vJRHHx",
        featured: false
    },
    {
        id: "tecnologia-4",
        name: "Caixa De Som Inteligente Alaxe Luz Led Colorida Bluetooth",
        category: "tecnologia",
        description: "Nota 4.5 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 67,80",
        image: "",
        link: "https://meli.la/2Q6tU3p",
        featured: false
    },
    {
        id: "tecnologia-5",
        name: "Caixa De Som Bluetooth 5.1 40w Resistente Água Ipx6",
        category: "tecnologia",
        description: "Nota 4.7 e +5mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 109,29",
        image: "",
        link: "https://meli.la/1zT6Kqy",
        featured: false
    },
    {
        id: "casa-6",
        name: "Jogo De Jantar 12 Peças Com Pratos Egípcios E Taças Diamond",
        category: "casa",
        description: "+1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 66,99",
        image: "",
        link: "https://meli.la/1292EaN",
        featured: false
    },
    {
        id: "casa-7",
        name: "Cobre leito matelado Queen Laura Enxovais dupla face leve confortável cor rose",
        category: "casa",
        description: "Nota 4.5 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 45,90",
        image: "",
        link: "https://meli.la/2WSfouP",
        featured: false
    },
    {
        id: "casa-8",
        name: "Kit 3 Cestos Organizadores De Bambu Multiuso Com Forro Cor Branco",
        category: "casa",
        description: "Nota 4.8 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 39,90",
        image: "",
        link: "https://meli.la/1hPE7rG",
        featured: false
    },
    {
        id: "casa-9",
        name: "Kit 5 Prateleira Banheiro Suporte Porta Shampoo E Sabonete",
        category: "casa",
        description: "Nota 4.5 e +5mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 39,90",
        image: "",
        link: "https://meli.la/1rdmWvE",
        featured: false
    },
    {
        id: "casa-10",
        name: "Jogo De Potes De Vidro Canelado Com Tampa Para Mantimentos",
        category: "casa",
        description: "Nota 4.4 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 33,90",
        image: "",
        link: "https://meli.la/1mu3qAH",
        featured: false
    },
    {
        id: "moda-11",
        name: "Vestido Social Alfaiataria Amarração Lateral Elegante Festa",
        category: "moda",
        description: "Nota 4.5 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 69,99",
        image: "",
        link: "https://meli.la/2xcMnVP",
        featured: false
    },
    {
        id: "moda-12",
        name: "Bermuda Linho Masculino Praia Verão Short Curto Hugo Jobs",
        category: "moda",
        description: "Nota 4.6 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 31,90",
        image: "",
        link: "https://meli.la/1NoGdr7",
        featured: false
    },
    {
        id: "moda-13",
        name: "Kit 4 Blusa Nula Manga Feminina Elegante Franzido Assimétrico",
        category: "moda",
        description: "Nota 4.7 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 68,90",
        image: "",
        link: "https://meli.la/2pvQ61W",
        featured: false
    },
    {
        id: "moda-14",
        name: "Top Puma Original Feminino Alta Sustentação Academia Fitness",
        category: "moda",
        description: "+250mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 45,99",
        image: "",
        link: "https://meli.la/2LzKCjv",
        featured: false
    },
    {
        id: "moda-15",
        name: "Camisa Social Gola Padre Masculina Verão Aspecto Linho",
        category: "moda",
        description: "Nota 4.7 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 73,90",
        image: "",
        link: "https://meli.la/2eoL9np",
        featured: false
    }

];
