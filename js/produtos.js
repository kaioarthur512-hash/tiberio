// ============================================
// PRODUTOS DO SITE
// ============================================
// Para adicionar um item, copie um bloco { ... }, cole abaixo e troque os dados.
// preco: use só o número (exemplo: 100). Sem preço definido, use null
// e o site mostra "Consulte o valor".
// As fotos ficam na pasta img.

const kits = [
    {
        nome: "Kit Rosa Completo",
        descricao: "Kit festa na mesa, para aniversários, chás de bebê e comemorações.",
        foto: "img/kit-rosa.jpg",
        itens: ["1 arco 50x50", "1 boleira grande", "2 boleiras pequenas", "2 bandejas"],
        aviso: "Mesa e flores aparecem na foto, mas não estão na lista do kit. Consulte se quiser incluir.",
        opcoes: [
            { nome: "Só o kit", preco: 100 },
            { nome: "Kit com balões", preco: 140 }
        ]
    }
];

const pecas = [
    { nome: "Arco de balões", descricao: "Para o fundo da mesa ou do painel.", foto: "img/arco-baloes.jpg", preco: null },
    { nome: "Cilindro", descricao: "Apoio para o bolo, os doces e as flores.", foto: "img/cilindros.jpg", preco: null },
    { nome: "Boleira", descricao: "Grande ou pequena. Diga o tamanho nas observações.", foto: "img/boleiras.jpg", preco: null },
    { nome: "Bandeja", descricao: "Para servir e expor os doces.", foto: "img/bandejas.jpg", preco: null }
];

// Cores do arco de balões do início do site.
const paletas = [
    { nome: "Rosa", cores: ["#f0447f", "#f98bb0", "#fcc4d6", "#d81b60", "#ffe3ec"] },
    { nome: "Candy", cores: ["#f7a1bd", "#5fcac6", "#b48be0", "#f7e267", "#d9a441"] },
    { nome: "Azul", cores: ["#2f7fd6", "#8cc4f2", "#d7ebfb", "#1d4f9c", "#ffffff"] },
    { nome: "Verde", cores: ["#3f8f5b", "#9ccb8f", "#dcedd2", "#25623c", "#d9a441"] },
    { nome: "Tibério", cores: ["#e0186c", "#12a3a8", "#6a1b9a", "#ff8a1f", "#24105c"] }
];
