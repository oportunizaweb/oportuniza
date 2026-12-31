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

];
