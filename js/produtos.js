// ============================================
// PRODUTOS DO SITE
// ============================================
// Para adicionar um item, copie um bloco { ... }, cole abaixo e troque os dados.
// preco: use só o número (exemplo: 100). Sem preço definido, use null
// e o site mostra "Consulte o valor".
// As fotos ficam na pasta img.

// fotos: a primeira aparece grande; as outras viram miniaturas para tocar.
const kits = [
    {
        nome: "Kit Rosa",
        descricao: "Arco, boleiras, bandejas e vaso para a mesa do bolo.",
        fotos: [
            { arquivo: "img/kit-rosa-com-baloes.jpg", legenda: "Kit com balões" },
            { arquivo: "img/kit-rosa-so-kit.jpg", legenda: "Só o kit, sem balões" }
        ],
        itens: ["1 mini arco de mesa, 50 x 50 cm", "1 boleira grande", "2 boleiras pequenas", "2 bandejas", "1 vaso com flores"],
        aviso: "Mesa e toalha aparecem na foto, mas não estão na lista do kit. Consulte se quiser incluir.",
        opcoes: [
            { nome: "Só o kit", preco: 90 },
            { nome: "Kit com balões", preco: 130 }
        ]
    },
    {
        nome: "Kit Arcos e Cilindros",
        descricao: "Para montar o fundo e a mesa do bolo. As peças vão com capa.",
        fotos: [
            { arquivo: "img/kit-vermelho.jpg", legenda: "Com capas vermelhas" },
            { arquivo: "img/arcos-dourados.jpg", legenda: "As peças sem as capas" }
        ],
        itens: ["1 arco romano", "1 arco redondo", "1 cilindro grande", "1 cilindro médio", "1 cilindro pequeno", "Capas das peças"],
        aviso: "Temos capas em várias cores e também personalizadas. Balões, boleiras, flores e enfeites da foto não estão na lista do kit. Consulte os valores.",
        opcoes: [
            { nome: "Só o kit", preco: 260 }
        ]
    }
];

// Peça com mais de um tamanho: troque "preco" por "tamanhos", como no Cilindro.
const pecas = [
    { nome: "Arco romano", descricao: "Tem 1,00 x 2,00 m. Arco alto para o fundo, vai com capa.", foto: "img/arco-romano.jpg", preco: 80 },
    { nome: "Arco redondo", descricao: "Tem 1,50 m. Arco grande para o fundo, vai com capa.", foto: "img/arco-redondo.jpg", preco: 80 },
    {
        nome: "Cilindro", descricao: "Vai com capa. Altura x boca: grande 80 x 51 cm, médio 57 x 47 cm, pequeno 44 x 39 cm.", foto: "img/cilindros-vermelhos.jpg",
        tamanhos: [
            { nome: "Grande", preco: 50 },
            { nome: "Médio", preco: 30 },
            { nome: "Pequeno", preco: 20 }
        ]
    },
    { nome: "Mini arco de mesa", descricao: "Tem 50 x 50 cm. Aro dourado para colocar em cima da mesa.", foto: "img/arco-de-mesa.jpg", preco: 50 },
    { nome: "Boleira grande", descricao: "Uma boleira rosa para o bolo.", foto: "img/boleira-grande.jpg", preco: 10 },
    { nome: "Par de boleiras pequenas", descricao: "Duas boleiras rosa para os doces.", foto: "img/boleiras-pequenas.jpg", preco: 10 },
    { nome: "Par de bandejas", descricao: "Duas bandejas para os doces.", foto: "img/bandejas-rosa.jpg", preco: 10 },
    { nome: "Vaso", descricao: "Vaso rosa, vai com flores.", foto: "img/vaso.jpg", preco: 10 },
    { nome: "Balões para o mini arco", descricao: "Já vão montados no mini arco de mesa. Para os arcos grandes, consulte o valor.", foto: "img/arco-baloes.jpg", preco: 40 }
];

// Cores do arco de balões do início do site.
const paletas = [
    { nome: "Rosa", cores: ["#f0447f", "#f98bb0", "#fcc4d6", "#d81b60", "#ffe3ec"] },
    { nome: "Candy", cores: ["#f7a1bd", "#5fcac6", "#b48be0", "#f7e267", "#d9a441"] },
    { nome: "Azul", cores: ["#2f7fd6", "#8cc4f2", "#d7ebfb", "#1d4f9c", "#ffffff"] },
    { nome: "Verde", cores: ["#3f8f5b", "#9ccb8f", "#dcedd2", "#25623c", "#d9a441"] },
    { nome: "Tibério", cores: ["#e0186c", "#12a3a8", "#6a1b9a", "#ff8a1f", "#24105c"] }
];
