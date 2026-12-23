// ============================================
// CONFIGURAÇÃO DO WHATSAPP
// ============================================
// 55 + DDD + número, sem espaços.

const numeroWhatsApp = "5562996910275";
const mensagemWhatsApp = "Olá! Vi o site da Tibério Decoração e Eventos e gostaria de fazer um orçamento.";

const linkWhatsApp = (texto) => `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;
const reais = (valor) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const precoTexto = (preco) => (preco === null ? "Consulte o valor" : reais(preco));
const buscar = (seletor) => document.querySelector(seletor);
const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)");

buscar(".whats").href = linkWhatsApp(mensagemWhatsApp);
buscar("#ano").textContent = new Date().getFullYear();


// ============================================
// MENU PARA CELULARES
// ============================================

const botaoMenu = buscar("#menuBotao");
const menu = buscar("#menu");

function abrirMenu(aberto) {
    menu.classList.toggle("aberto", aberto);
    botaoMenu.setAttribute("aria-expanded", aberto);
    botaoMenu.textContent = aberto ? "Fechar" : "Menu";
}

botaoMenu.addEventListener("click", () => abrirMenu(!menu.classList.contains("aberto")));
menu.addEventListener("click", (evento) => { if (evento.target.closest("a")) abrirMenu(false); });
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("aberto")) {
        abrirMenu(false);
        botaoMenu.focus();
    }
});


// ============================================
// FOTO TOCÁVEL
// ============================================

const foto = buscar("#foto");
const nomeKit = {
    precoKit: `${kit.nome} (só o kit)`,
    precoComBaloes: `${kit.nome} (kit com balões)`
};
let escolhida = null;

const usos = (extra = "") => pecasDaFoto.map((peca) => `<use href="#p-${peca.id}" data-peca="${peca.id}" ${extra}/>`).join("");
buscar("#recortes").innerHTML = usos();
buscar("#contornos").innerHTML = usos('filter="url(#contorno)"');
buscar("#alvos").innerHTML = usos();

buscar("#listaPecas").innerHTML = pecasDaFoto.map((peca) =>
    `<li><button type="button" class="peca-botao" data-peca="${peca.id}" aria-pressed="false">${peca.lista}</button></li>`).join("");

// Acende uma peça na foto e escurece o resto. Sem id, apaga tudo.
function acender(id) {
    foto.classList.toggle("acesa", Boolean(id));
    document.querySelectorAll("#recortes use, #contornos use").forEach((uso) => {
        uso.classList.toggle("ligada", uso.dataset.peca === id);
    });
}

function mostrarDetalhe() {
    const peca = pecasDaFoto.find((item) => item.id === escolhida);
    let html;

    if (!peca) {
        html = `<h2>${kit.nome}</h2>
            <p>${reais(kit.precoKit)} só o kit, ou ${reais(kit.precoComBaloes)} com balões.</p>
            <a class="botao" href="#kit">Ver preço do kit</a>`;
    } else if (peca.comBaloes) {
        html = `<h2>${peca.nome}</h2><p>${peca.texto}</p>
            <button type="button" class="botao" data-kit="precoComBaloes">Adicionar kit com balões</button>`;
    } else {
        html = `<h2>${peca.nome}</h2><p>${peca.texto} Para alugar só a peça, consulte o valor.</p>
            <button type="button" class="botao" data-add="${peca.alugar}" data-preco="${peca.preco ?? ""}">Adicionar só esta peça</button>`;
    }
    buscar("#detalhe").innerHTML = html;
}

function escolher(id) {
    pararDemonstracao();
    escolhida = escolhida === id ? null : id;
    acender(escolhida);
    document.querySelectorAll(".peca-botao").forEach((botao) => {
        botao.setAttribute("aria-pressed", botao.dataset.peca === escolhida);
    });
    mostrarDetalhe();
}

buscar("#alvos").addEventListener("click", (evento) => escolher(evento.target.closest("use").dataset.peca));
buscar("#listaPecas").addEventListener("click", (evento) => {
    const botao = evento.target.closest("button");
    if (botao) escolher(botao.dataset.peca);
});

// Ao abrir, as peças acendem uma vez, em sequência: mostra que dá para tocar.
let demonstracao = [];
function pararDemonstracao() {
    demonstracao.forEach(clearTimeout);
    demonstracao = [];
}
if (!menosMovimento.matches) {
    pecasDaFoto.forEach((peca, i) => demonstracao.push(setTimeout(acender, 900 + i * 520, peca.id)));
    demonstracao.push(setTimeout(acender, 900 + pecasDaFoto.length * 520, null));
}

mostrarDetalhe();


// ============================================
// PREÇOS E PEÇAS AVULSAS
// ============================================

document.querySelectorAll("[data-valor]").forEach((campo) => {
    campo.innerHTML = `<small>R$</small>${kit[campo.dataset.valor].toLocaleString("pt-BR")}`;
});

buscar("#gradePecas").innerHTML = pecas.map((peca) => `
    <article class="peca">
        <img src="${peca.foto}" alt="" width="700" height="700" loading="lazy">
        <div class="peca-texto">
            <h3>${peca.nome}</h3>
            <p>${peca.descricao} <span class="consulte">${precoTexto(peca.opcoes[0].preco)}</span></p>
            <div class="peca-acoes">
                ${peca.opcoes.map((opcao) => `<button type="button" class="botao" data-add="${opcao.nome}" data-preco="${opcao.preco ?? ""}" aria-label="Adicionar ${opcao.nome}">${opcao.botao ? `Adicionar ${opcao.botao.toLowerCase()}` : "Adicionar"}</button>`).join("")}
            </div>
        </div>
    </article>`).join("");


// ============================================
// PEDIDO
// ============================================

const pedido = new Map(); // nome -> { preco, quantidade }
const formulario = buscar("#formulario");

function mudarQuantidade(nome, diferenca, preco = null) {
    const item = pedido.get(nome) || { preco, quantidade: 0 };
    item.quantidade += diferenca;
    if (item.quantidade > 0) pedido.set(nome, item);
    else pedido.delete(nome);
    mostrarPedido();
}

function resumoValor() {
    const itens = [...pedido.values()];
    const total = itens.reduce((soma, item) => soma + (item.preco ?? 0) * item.quantidade, 0);
    const temConsulta = itens.some((item) => item.preco === null);
    if (!total) return "a consultar";
    return temConsulta ? `${reais(total)} + itens a consultar` : reais(total);
}

function mostrarPedido() {
    const quantidade = [...pedido.values()].reduce((soma, item) => soma + item.quantidade, 0);

    buscar("#pedidoItens").innerHTML = [...pedido].map(([nome, item]) => `
        <li>
            <span>${nome}<small>${precoTexto(item.preco)}</small></span>
            <span class="quantidade">
                <button type="button" data-item="${nome}" data-mudar="-1" aria-label="Tirar um: ${nome}">−</button>
                <b>${item.quantidade}</b>
                <button type="button" data-item="${nome}" data-mudar="1" aria-label="Mais um: ${nome}">+</button>
            </span>
        </li>`).join("");

    buscar("#pedidoTotal").textContent = quantidade ? `Total: ${resumoValor()}` : "";
    buscar("#pedidoVazio").hidden = quantidade > 0;
    buscar("#verPedido").hidden = quantidade === 0;
    document.querySelectorAll(".contador").forEach((contador) => {
        contador.textContent = quantidade;
        contador.hidden = quantidade === 0;
    });
}

function confirmar(botao) {
    botao.dataset.texto ??= botao.textContent;
    botao.textContent = "Adicionado";
    clearTimeout(botao.espera);
    botao.espera = setTimeout(() => { botao.textContent = botao.dataset.texto; }, 1500);
}

document.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button");
    if (!botao) return;
    const { add, preco, kit: opcaoKit, item, mudar, modo } = botao.dataset;

    if (add) {
        mudarQuantidade(add, 1, preco === "" ? null : Number(preco));
        confirmar(botao);
    } else if (opcaoKit) {
        mudarQuantidade(nomeKit[opcaoKit], 1, kit[opcaoKit]);
        confirmar(botao);
    } else if (item) {
        mudarQuantidade(item, Number(mudar));
        // A lista é refeita: devolve o foco para quem usa o teclado.
        const botoes = [...document.querySelectorAll("[data-mudar]")];
        const mesmo = botoes.find((outro) => outro.dataset.item === item && outro.dataset.mudar === mudar);
        (mesmo || botoes[0] || formulario.elements.nome).focus({ preventScroll: true });
    } else if (modo) {
        formulario.elements.modo.value = modo;
        mostrarLocal();
        buscar("#pedido").scrollIntoView();
    }
});

function mostrarLocal() {
    buscar("#campoLocal").hidden = formulario.elements.modo.value === "Pegue e Monte";
}
formulario.elements.modo.addEventListener("change", mostrarLocal);

// Não deixa escolher uma data que já passou.
const hoje = new Date();
formulario.elements.data.min = [
    hoje.getFullYear(),
    String(hoje.getMonth() + 1).padStart(2, "0"),
    String(hoje.getDate()).padStart(2, "0")
].join("-");

function montarMensagem() {
    const campo = (nome) => formulario.elements[nome].value.trim();
    const linhas = [
        "Olá! Montei este pedido no site da Tibério:",
        "",
        `*Nome:* ${campo("nome")}`,
        `*Data da festa:* ${campo("data").split("-").reverse().join("/")}`,
        `*Tipo de festa:* ${campo("tipo")}`,
        `*Quem monta:* ${campo("modo")}`
    ];
    if (campo("modo") !== "Pegue e Monte" && campo("local")) linhas.push(`*Local:* ${campo("local")}`);
    linhas.push("");

    if (pedido.size) {
        linhas.push("*Itens:*");
        pedido.forEach((item, nome) => linhas.push(`- ${item.quantidade}x ${nome}: ${precoTexto(item.preco)}`));
        linhas.push(`*Total:* ${resumoValor()}`);
    } else {
        linhas.push("Ainda não escolhi os itens. Pode me dar uma sugestão?");
    }
    if (campo("obs")) linhas.push("", `*Observações:* ${campo("obs")}`);
    return linhas.join("\n");
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    window.open(linkWhatsApp(montarMensagem()), "_blank", "noopener");
});

mostrarPedido();
mostrarLocal();

// Esconde o botão "Ver pedido" quando o próprio pedido ou o rodapé está na tela.
const visiveis = new Set();
const vigia = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => visiveis[entrada.isIntersecting ? "add" : "delete"](entrada.target));
    document.body.classList.toggle("sem-flutuante", visiveis.size > 0);
}, { rootMargin: "0px 0px -20% 0px" });
vigia.observe(buscar("#pedido"));
vigia.observe(buscar("#rodape"));
