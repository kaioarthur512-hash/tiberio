// ============================================
// PRODUTOS DO SITE
// ============================================
// preco: use só o número (exemplo: 100). Sem preço definido, use null
// e o site mostra "Consulte o valor".

// KIT DA ABERTURA
const kit = {
    nome: "Kit Rosa Completo",
    precoKit: 100,
    precoComBaloes: 140
};

// PEÇAS TOCÁVEIS DA FOTO
// id: precisa ser igual ao desenho da peça no index.html (p-arco, p-grande...).
// alugar: nome que entra no pedido quando a pessoa quer só aquela peça.
const pecasDaFoto = [
    { id: "arco", lista: "1 arco 50x50", nome: "Arco 50x50", texto: "O aro dourado que fica no fundo da mesa. Vem 1 no kit.", alugar: "Arco 50x50", preco: null },
    { id: "grande", lista: "1 boleira grande", nome: "Boleira grande", texto: "Fica no centro da mesa, para o bolo. Vem 1 no kit.", alugar: "Boleira grande", preco: null },
    { id: "pequena", lista: "2 boleiras pequenas", nome: "Boleira pequena", texto: "Para levantar os doces dos lados do bolo. Vêm 2 no kit.", alugar: "Boleira pequena", preco: null },
    { id: "bandeja", lista: "2 bandejas", nome: "Bandeja", texto: "Para servir os doces na frente da mesa. Vêm 2 no kit.", alugar: "Bandeja", preco: null },
    { id: "baloes", lista: "Balões, à parte", nome: "Balões", texto: "Não vêm no kit de R$ 100. Com eles, o kit completo sai por R$ 140.", comBaloes: true }
];

// PEÇAS AVULSAS
// opcoes: cada uma vira um botão. "nome" é o que aparece no pedido.
const pecas = [
    { nome: "Arco de balões", descricao: "Para o fundo da mesa ou do painel.", foto: "img/arco-baloes.jpg", opcoes: [{ nome: "Arco de balões", preco: null }] },
    { nome: "Cilindro", descricao: "Apoio para o bolo, os doces e as flores.", foto: "img/cilindros.jpg", opcoes: [{ nome: "Cilindro", preco: null }] },
    { nome: "Boleira", descricao: "Em dois tamanhos.", foto: "img/boleiras.jpg", opcoes: [{ nome: "Boleira grande", botao: "Grande", preco: null }, { nome: "Boleira pequena", botao: "Pequena", preco: null }] },
    { nome: "Bandeja", descricao: "Para servir e expor os doces.", foto: "img/bandejas.jpg", opcoes: [{ nome: "Bandeja", preco: null }] }
];
