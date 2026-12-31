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
        image: "https://http2.mlstatic.com/D_NQ_NP_909186-MLA120312476131_102026-O.webp",
        link: "https://meli.la/21XPhZd",
        featured: false
    },
    {
        id: "tecnologia-2",
        name: "Fone Ouvido Bluetooth 5.1 Wireless Alta Definição Coolmusic",
        category: "tecnologia",
        description: "Nota 4.6 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 24,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_960127-MLA109738568733_032026-O.webp",
        link: "https://meli.la/23sKEBk",
        featured: false
    },
    {
        id: "tecnologia-3",
        name: "Fone Bluetooth 5.3 Davely D981 Tws Com Microfone E Bateria 24h",
        category: "tecnologia",
        description: "Nota 4.7 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 24,24",
        image: "https://http2.mlstatic.com/D_NQ_NP_891213-MLA99600579468_122025-O.webp",
        link: "https://meli.la/1vJRHHx",
        featured: false
    },
    {
        id: "tecnologia-4",
        name: "Caixa De Som Inteligente Alaxe Luz Led Colorida Bluetooth",
        category: "tecnologia",
        description: "Nota 4.5 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 67,80",
        image: "https://http2.mlstatic.com/D_NQ_NP_689777-MLB119451171478_112026-O.webp",
        link: "https://meli.la/2Q6tU3p",
        featured: false
    },
    {
        id: "tecnologia-5",
        name: "Caixa De Som Bluetooth 5.1 40w Resistente Água Ipx6",
        category: "tecnologia",
        description: "Nota 4.7 e +5mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 109,29",
        image: "https://http2.mlstatic.com/D_NQ_NP_886050-MLB107998917732_032026-O.webp",
        link: "https://meli.la/1zT6Kqy",
        featured: false
    },
    {
        id: "casa-6",
        name: "Jogo De Jantar 12 Peças Com Pratos Egípcios E Taças Diamond",
        category: "casa",
        description: "+1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 66,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_635293-MLB122300631487_112026-O.webp",
        link: "https://meli.la/1292EaN",
        featured: false
    },
    {
        id: "casa-7",
        name: "Cobre leito matelado Queen Laura Enxovais dupla face leve confortável cor rose",
        category: "casa",
        description: "Nota 4.5 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 45,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_694961-MLA109600192280_042026-O.webp",
        link: "https://meli.la/2WSfouP",
        featured: false
    },
    {
        id: "casa-8",
        name: "Kit 3 Cestos Organizadores De Bambu Multiuso Com Forro Cor Branco",
        category: "casa",
        description: "Nota 4.8 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 39,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_878298-MLA123989610123_122026-O.webp",
        link: "https://meli.la/1hPE7rG",
        featured: false
    },
    {
        id: "casa-9",
        name: "Kit 5 Prateleira Banheiro Suporte Porta Shampoo E Sabonete",
        category: "casa",
        description: "Nota 4.5 e +5mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 39,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_790838-MLB110222905623_042026-O.webp",
        link: "https://meli.la/1rdmWvE",
        featured: false
    },
    {
        id: "casa-10",
        name: "Jogo De Potes De Vidro Canelado Com Tampa Para Mantimentos",
        category: "casa",
        description: "Nota 4.4 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 33,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_897199-MLB115750483166_092026-O.webp",
        link: "https://meli.la/1mu3qAH",
        featured: false
    },
    {
        id: "moda-11",
        name: "Vestido Social Alfaiataria Amarração Lateral Elegante Festa",
        category: "moda",
        description: "Nota 4.5 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 69,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_927964-MLB111158564067_052026-O.webp",
        link: "https://meli.la/2xcMnVP",
        featured: false
    },
    {
        id: "moda-12",
        name: "Bermuda Linho Masculino Praia Verão Short Curto Hugo Jobs",
        category: "moda",
        description: "Nota 4.6 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 31,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_616249-MLB83253099315_032025-O.webp",
        link: "https://meli.la/1NoGdr7",
        featured: false
    },
    {
        id: "moda-13",
        name: "Kit 4 Blusa Nula Manga Feminina Elegante Franzido Assimétrico",
        category: "moda",
        description: "Nota 4.7 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 68,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_887354-MLB120429305277_102026-O.webp",
        link: "https://meli.la/2pvQ61W",
        featured: false
    },
    {
        id: "moda-14",
        name: "Top Puma Original Feminino Alta Sustentação Academia Fitness",
        category: "moda",
        description: "+250mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 45,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_899152-MLB113410235826_072026-O.webp",
        link: "https://meli.la/2LzKCjv",
        featured: false
    },
    {
        id: "moda-15",
        name: "Camisa Social Gola Padre Masculina Verão Aspecto Linho",
        category: "moda",
        description: "Nota 4.7 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 73,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_626716-MLB124727805513_122026-O.webp",
        link: "https://meli.la/2eoL9np",
        featured: false
    },
    {
        id: "beleza-16",
        name: "Kit Maleta De Maquiagem Completa Profissional Luxo Presente",
        category: "beleza",
        description: "Nota 4.9 e +5mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 154,77",
        image: "https://http2.mlstatic.com/D_NQ_NP_627088-MLB121137890084_122026-O.webp",
        link: "https://meli.la/296t13x",
        featured: false
    },
    {
        id: "beleza-17",
        name: "Kit Unhas De Gel Cabine Lixadeira Alongamento Extensão",
        category: "beleza",
        description: "Nota 4.7 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 164,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_703517-MLB116778241110_092026-O.webp",
        link: "https://meli.la/2wwfTwK",
        featured: false
    },
    {
        id: "beleza-18",
        name: "Kit Primer Sem Ácido + Desidrat Desidratador De Unhas Vòlia",
        category: "beleza",
        description: "Nota 4.8 e +5mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 37,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_762820-MLB99388244367_112025-O.webp",
        link: "https://meli.la/23kNzhn",
        featured: false
    },
    {
        id: "beleza-19",
        name: "Caneta Depilador Sobrancelha Elétrico Super Premium Cor Branco Cartel Barber Shop",
        category: "beleza",
        description: "Nota 4.7 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 19,00",
        image: "https://http2.mlstatic.com/D_NQ_NP_971232-MLA114502386200_082026-O.webp",
        link: "https://meli.la/2UgQGjz",
        featured: false
    },
    {
        id: "beleza-20",
        name: "Depilador Philips Satinelli Bre229/00 Bivolt - Rosa",
        category: "beleza",
        description: "Nota 4.8 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 209,00",
        image: "https://http2.mlstatic.com/D_NQ_NP_776474-MLA85503831924_062025-O.webp",
        link: "https://meli.la/2tJmCYx",
        featured: false
    },
    {
        id: "games-21",
        name: "Controle Sem Fio Joystick REDFIN Bluetooth Compatível Para Ps4 Videogame Tv Samsung Pc P4 Ps 4 Manete Pc Gamer Tv Smart Controle Bluetooth Celular Headset Sem Fio Com P2 Marca Redfin",
        category: "games",
        description: "Nota 4.7 e +250mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 59,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_762912-MLA105696431793_012026-O.webp",
        link: "https://meli.la/2EvCv9H",
        featured: false
    },
    {
        id: "games-22",
        name: "Fone De Ouvido Headset Gamer Havit H2002d P3 Para PS3/PS4/PS5/XBOX/PC Cor Preto",
        category: "games",
        description: "Nota 4.9 e +100mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 189,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_759854-MLA99487952684_112025-O.webp",
        link: "https://meli.la/2Zcx8EL",
        featured: false
    },
    {
        id: "games-23",
        name: "Headset Gamer Redragon Zeus Lite Preto Drivers 53mm com Microfone Removível",
        category: "games",
        description: "Nota 4.9 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 174,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_743438-MLA105468591979_012026-O.webp",
        link: "https://meli.la/18QV1M2",
        featured: false
    },
    {
        id: "games-24",
        name: "Kit Teclado E Mouse Gamer Led Rgb Para Notebook Computador Preto",
        category: "games",
        description: "Nota 4.7 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 49,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_934333-MLA114684248612_082026-O.webp",
        link: "https://meli.la/2mJBFBK",
        featured: false
    },
    {
        id: "games-25",
        name: "Kit Teclado Gamer Thype Membrana Com Mouse Rgb Luminoso Cor Do Mouse Preto Cor Do Teclado Preto",
        category: "games",
        description: "Nota 4.8 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 59,24",
        image: "https://http2.mlstatic.com/D_NQ_NP_769634-MLA112411572617_052026-O.webp",
        link: "https://meli.la/2LjyXvY",
        featured: false
    },
    {
        id: "tecnologia-26",
        name: "Projetor Portátil HY300 Mini 4K Compatível Android 11 Wi-Fi 5G Bluetooth Smart Portátil Rotação 180° Tela Grande para Filmes Séries Jogos Aulas e Apresentações Home Theater Cinema - Hardline",
        category: "tecnologia",
        description: "Nota 4.7 e +5mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 186,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_718535-MLA118804344680_102026-O.webp",
        link: "https://meli.la/27rE3DX",
        featured: false
    },
    {
        id: "tecnologia-27",
        name: "Microfone Lapela Redondo Sem Fio Duplo Imã iPhone E Android",
        category: "tecnologia",
        description: "Nota 4.6 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 52,19",
        image: "https://http2.mlstatic.com/D_NQ_NP_658358-MLB118544229797_102026-O-microfone-lapela-redondo-sem-fio-duplo-ima-iphone-e-android.webp",
        link: "https://meli.la/2edZNXd",
        featured: false
    },
    {
        id: "tecnologia-28",
        name: "Mini Gravador De Voz Digital 8gb Até 96h Discreto Espião Usb",
        category: "tecnologia",
        description: "Nota 4.6 e +5mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 74,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_818035-MLB100277221586_122025-O-mini-gravador-de-voz-digital-8gb-ate-96h-discreto-espiao-usb.webp",
        link: "https://meli.la/1ePd9eL",
        featured: false
    },
    {
        id: "tecnologia-29",
        name: "Smart Tv 32 Philco P32vik Roku Led Dolby Audio Hdr Wi-fi 110/220v",
        category: "tecnologia",
        description: "Nota 4.9 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 1.049,00",
        image: "https://http2.mlstatic.com/D_NQ_NP_904550-MLA100972962937_122025-O.webp",
        link: "https://meli.la/2bbCinH",
        featured: false
    },
    {
        id: "tecnologia-30",
        name: "Fire Stick Tv 4k Amazon Ultima Geração Alexa Original c/ VEGA-OS Preto",
        category: "tecnologia",
        description: "Nota 4.8 e +500 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 281,06",
        image: "https://http2.mlstatic.com/D_NQ_NP_918858-MLA117319043234_102026-O.webp",
        link: "https://meli.la/28MD6Rg",
        featured: false
    },
    {
        id: "casa-31",
        name: "Garrafa Térmica 2,5L Atacama Azul - Soprano",
        category: "casa",
        description: "Nota 4.7 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 39,28",
        image: "https://http2.mlstatic.com/D_NQ_NP_908409-MLA121811326262_122026-O.webp",
        link: "https://meli.la/2dZbsMw",
        featured: false
    },
    {
        id: "casa-32",
        name: "Camera Dupla Segurança Giratoria 360 Externa Wifi Full Hd",
        category: "casa",
        description: "Nota 4.8 e +500 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 114,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_740603-MLB120314503418_112026-O-camera-dupla-seguranca-giratoria-360-externa-wifi-full-hd.webp",
        link: "https://meli.la/22TrVQp",
        featured: false
    },
    {
        id: "casa-33",
        name: "Cafeteira Italiana Carneiri de Aço Inoxidável para 6 Xícaras e Fogão de Indução",
        category: "casa",
        description: "Nota 4.8 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 50,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_881945-MLA113523297381_062026-O.webp",
        link: "https://meli.la/1fMp92X",
        featured: false
    },
    {
        id: "casa-34",
        name: "Boleira Com Tampa Transparente Mesa Posta Em Acrílico Resistente Ou Confeitaria BPA Free",
        category: "casa",
        description: "Nota 4.8 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 69,93",
        image: "https://http2.mlstatic.com/D_NQ_NP_802614-MLA115917121484_092026-O.webp",
        link: "https://meli.la/278pvyw",
        featured: false
    },
    {
        id: "casa-35",
        name: "Bandeja Giratória 360° Bambu Organizadora Cozinha Temperos",
        category: "casa",
        description: "Nota 4.9 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 71,49",
        image: "https://http2.mlstatic.com/D_NQ_NP_668844-MLB117879408469_092026-O-bandeja-giratoria-360-bambu-organizadora-cozinha-temperos.webp",
        link: "https://meli.la/1izR3MQ",
        featured: false
    },
    {
        id: "moda-36",
        name: "Kit Organizador de Mala com 7 Necessaires Impermeáveis para Viagem",
        category: "moda",
        description: "Nota 4.8 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 37,49",
        image: "https://http2.mlstatic.com/D_NQ_NP_808519-MLA99627343204_122025-O.webp",
        link: "https://meli.la/1dJKAUS",
        featured: false
    },
    {
        id: "moda-37",
        name: "Maiô Transpassado Barriga Chapada Compressão Leve Modeladora",
        category: "moda",
        description: "Nota 4.9 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 78,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_880390-MLB111924718794_062026-O-maio-transpassado-barriga-chapada-compressao-leve-modeladora.webp",
        link: "https://meli.la/1ELs5VQ",
        featured: false
    },
    {
        id: "moda-38",
        name: "Vestido Justo Longo Costas Nuas Fenda Lateral Colado Preto",
        category: "moda",
        description: "Nota 4.8 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 69,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_889324-MLB110586514064_052026-O-vestido-justo-longo-costas-nuas-fenda-lateral-colado-preto.webp",
        link: "https://meli.la/1X9NL32",
        featured: false
    },
    {
        id: "moda-39",
        name: "Kit 3 Bermuda Masculina Plus Size Tactel Elastano Academia",
        category: "moda",
        description: "Nota 4.8 e +5mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 97,86",
        image: "https://http2.mlstatic.com/D_NQ_NP_828534-MLB121862136521_112026-O-kit-3-bermuda-masculina-plus-size-tactel-elastano-academia.webp",
        link: "https://meli.la/1yXxB6U",
        featured: false
    },
    {
        id: "moda-40",
        name: "Kit 3 Em 1 Sandália + Babuche + Chinelo Infantil Menino Kids",
        category: "moda",
        description: "Nota 4.8 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 72,20",
        image: "https://http2.mlstatic.com/D_NQ_NP_752057-MLB110071042587_042026-O-kit-3-em-1-sandalia-babuche-chinelo-infantil-menino-kids.webp",
        link: "https://meli.la/1vpKXoq",
        featured: false
    },
    {
        id: "beleza-41",
        name: "Kit Protetor Solar Nivea Sun FPS 50 Corporal 200ml + 100ml 2 Protetores Proteção Uva E Uvb",
        category: "beleza",
        description: "Nota 4.9 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 59,50",
        image: "https://http2.mlstatic.com/D_NQ_NP_758744-MLA123267711985_122026-O.webp",
        link: "https://meli.la/1xMyEeE",
        featured: false
    },
    {
        id: "beleza-42",
        name: "Escova Secadora de Cabelos Soft Beauty Cherry Philco Pec13 1300w 4 em 1 seca, alisa, modela e dá volume",
        category: "beleza",
        description: "Nota 4.8 e +50mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 89,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_653169-MLA99851166997_112025-O.webp",
        link: "https://meli.la/14eTC5t",
        featured: false
    },
    {
        id: "beleza-43",
        name: "Natura Tododia Hidratante Acerola E Hibisco Refil 400ml",
        category: "beleza",
        description: "Nota 4.9 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 40,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_852732-MLA88457896813_072025-O.webp",
        link: "https://meli.la/1cr1jbe",
        featured: false
    },
    {
        id: "beleza-44",
        name: "Modelador de cachos de barril Taiff Curves 2.5cm de diâmetro",
        category: "beleza",
        description: "Nota 4.9 e +100mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 178,84",
        image: "https://http2.mlstatic.com/D_NQ_NP_845083-MLA79629755600_102024-O.webp",
        link: "https://meli.la/1xTbD9b",
        featured: false
    },
    {
        id: "beleza-45",
        name: "Kit Gloss Hidratante Labial Franboesa + Gloss Labial Lip Bunny Triple Chocolate - Fran By Franciny Ehlke - Cuidados De Maria",
        category: "beleza",
        description: "Nota 4.8 e +5mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 38,00",
        image: "https://http2.mlstatic.com/D_NQ_NP_842770-MLA116205993339_082026-O.webp",
        link: "https://meli.la/1Zg3XYN",
        featured: false
    },
    {
        id: "games-46",
        name: "Grip Suporte Carregador Adaptador Controle Manete FlatShop Compatível Para Joy-con Joy-pad Nintendo Switch V1 Oled",
        category: "games",
        description: "Nota 4.8 e +500 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 39,92",
        image: "https://http2.mlstatic.com/D_NQ_NP_769997-MLA116108625653_082026-O.webp",
        link: "https://meli.la/1QcfXHM",
        featured: false
    },
    {
        id: "games-47",
        name: "Sony PlayStation Store Gift Card R$ 150 (Digital)",
        category: "games",
        description: "Nota 5.0 e +750mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 150,00",
        image: "https://http2.mlstatic.com/D_NQ_NP_902418-MLA116666090065_082026-O.webp",
        link: "https://meli.la/24b7HG5",
        featured: false
    },
    {
        id: "games-48",
        name: "Cadeira Gamer Lancer Preta e Branca Healer",
        category: "games",
        description: "Nota 4.7 e +10mil vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 521,55",
        image: "https://http2.mlstatic.com/D_NQ_NP_951583-MLA105697862101_012026-O.webp",
        link: "https://meli.la/2Ba3Wcb",
        featured: false
    },
    {
        id: "games-49",
        name: "Grand Theft Auto VI (XBOX Series X|S) (Digital)",
        category: "games",
        description: "Nota 5.0 e +1000 vendidos. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 449,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_648692-MLA122000047237_112026-O.webp",
        link: "https://meli.la/1rY15Xs",
        featured: false
    },
    {
        id: "games-50",
        name: "Controle sem fio Microsoft Xbox One Controller preto com cabo para Windows",
        category: "games",
        description: "Nota 4.8 e +10mil vendidos. Preço no Pix. O preço pode mudar — confira no Mercado Livre.",
        price: "R$ 395,91",
        image: "https://http2.mlstatic.com/D_NQ_NP_663291-MLU78549262250_082024-O.webp",
        link: "https://meli.la/1VXBMc8",
        featured: false
    }


    {
        id: "echo-dot-alexa-amazon",
        name: "Echo Dot Smart speaker com Alexa",
        category: "tecnologia",
        store: "amazon",
        description: "Nota 4,8 e mais de 102 mil avaliações. Som vibrante, Wi-Fi e Bluetooth. O preço pode mudar — confira na Amazon.",
        price: "R$ 599,00",
        image: "data:image/jpeg;base64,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",
        link: "https://link.amazon/B02Bcl3gP",
        featured: true
    },
];
