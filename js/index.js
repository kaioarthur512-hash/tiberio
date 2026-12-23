// ============================================
// CONFIGURAÇÃO DO WHATSAPP
// ============================================
// 55 + DDD + número, sem espaços.

const numeroWhatsApp = "5562996910275";
const mensagemWhatsApp = "Olá! Vi o site da Tibério Decoração e Eventos e gostaria de fazer um orçamento.";

const linkWhatsApp = (texto) => `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;
const reais = (valor) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const buscar = (seletor) => document.querySelector(seletor);

document.querySelectorAll(".whatsapp-link").forEach((link) => {
    link.href = linkWhatsApp(mensagemWhatsApp);
});

buscar("#currentYear").textContent = new Date().getFullYear();


// ============================================
// TRANSIÇÕES DE ALTURA
// ============================================
// Faz a mudança e leva a caixa da altura antiga até a nova, sem salto.

const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const curva = "cubic-bezier(.22, .8, .3, 1)";

function animarAltura(caixa, mudar) {
    const antes = caixa.offsetHeight;
    if (caixa.animacao) caixa.animacao.cancel();
    mudar();
    const depois = caixa.offsetHeight;

    if (menosMovimento.matches || antes === depois) return;

    caixa.animacao = caixa.animate(
        [{ height: `${antes}px`, overflow: "clip" }, { height: `${depois}px`, overflow: "clip" }],
        { duration: 380, easing: curva }
    );
}


// ============================================
// MENU PARA CELULARES
// ============================================

const botaoMenu = buscar("#menuToggle");
const menu = buscar("#mainNav");

function abrirMenu(aberto) {
    menu.classList.toggle("open", aberto);
    botaoMenu.setAttribute("aria-expanded", aberto);
    botaoMenu.textContent = aberto ? "Fechar" : "Menu";
}

botaoMenu.addEventListener("click", () => abrirMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (evento) => {
    if (evento.target.closest("a")) abrirMenu(false);
});


// ============================================
// ARCO DE BALÕES E CORES DA FESTA
// ============================================

let corEscolhida = ""; // só vai para o pedido se o cliente escolher

function desenharBaloes() {
    const desvios = [-27, 24, -2];
    const tamanhos = [25, 19, 29, 22, 16, 27, 20];
    let svg = "";
    let n = 0;

    // Acompanha o aro, de baixo à esquerda até o alto à direita.
    for (let angulo = 118; angulo <= 312; angulo += 7.5) {
        desvios.forEach((desvio, i) => {
            const raio = tamanhos[(n * 3 + i) % tamanhos.length];
            const rad = ((angulo + i * 2.5) * Math.PI) / 180;
            const x = (270 + (205 + desvio) * Math.cos(rad)).toFixed(1);
            const y = (255 + (205 + desvio) * Math.sin(rad)).toFixed(1);
            const cor = (n * 2 + i * 3 + (n % 3)) % 5;

            svg += `<g class="balloon" style="animation-delay:${n * 14}ms">
                <ellipse cx="${x}" cy="${y}" rx="${raio}" ry="${raio * 1.08}" style="fill:var(--b${cor})"/>
                <ellipse cx="${x - raio * 0.35}" cy="${y - raio * 0.42}" rx="${raio * 0.2}" ry="${raio * 0.3}" fill="#fff" opacity=".6" transform="rotate(35 ${x - raio * 0.35} ${y - raio * 0.42})"/>
            </g>`;
            n++;
        });
    }

    buscar("#balloons").innerHTML = svg;
}

function pintar(paleta) {
    paleta.cores.forEach((cor, i) => buscar(".hero-scene").style.setProperty(`--b${i}`, cor));
}

paletas.forEach((paleta, i) => {
    const opcao = document.createElement("label");
    opcao.className = "palette";
    opcao.innerHTML = `
        <input type="radio" name="paleta" ${i === 0 ? "checked" : ""}>
        <span class="dots">${paleta.cores.slice(0, 3).map((cor) => `<i style="background:${cor}"></i>`).join("")}</span>
        ${paleta.nome}`;

    // "click" também vale para a cor que já vem marcada.
    opcao.querySelector("input").addEventListener("click", () => {
        corEscolhida = paleta.nome;
        pintar(paleta);
        mostrarPedido();
    });
    buscar("#palettes").append(opcao);
});

pintar(paletas[0]);
desenharBaloes();


// ============================================
// CATÁLOGO
// ============================================

const precoTexto = (preco) => (preco === null ? "Consulte o valor" : reais(preco));

const botaoAdicionar = (nome, preco, texto) =>
    `<button type="button" class="button" data-add="${nome}" data-price="${preco ?? ""}">${texto}</button>`;

buscar("#painel-kits").innerHTML = kits.map((kit) => `
    <article class="kit">
        <div class="kit-photos">
            <img class="kit-main" src="${kit.fotos[0].arquivo}" alt="${kit.nome}: ${kit.fotos[0].legenda}" width="864" height="900">
            <p class="kit-caption" aria-live="polite">${kit.fotos[0].legenda}</p>
            <div class="kit-thumbs"${kit.fotos.length < 2 ? " hidden" : ""}>
                ${kit.fotos.map((foto, i) => `<button type="button" data-photo="${foto.arquivo}" data-caption="${foto.legenda}" data-kit="${kit.nome}" aria-pressed="${i === 0}" aria-label="Ver foto: ${foto.legenda}"><img src="${foto.arquivo}" alt="" width="84" height="84" loading="lazy"></button>`).join("")}
            </div>
        </div>
        <div class="kit-info">
            <h3>${kit.nome}</h3>
            <p>${kit.descricao}</p>
            <ul class="kit-items">${kit.itens.map((item) => `<li>${item}</li>`).join("")}</ul>
            <div class="kit-options">
                ${kit.opcoes.map((opcao) => `
                    <div class="kit-option">
                        <p>${opcao.nome} <strong>${precoTexto(opcao.preco)}</strong></p>
                        ${botaoAdicionar(`${kit.nome} (${opcao.nome.toLowerCase()})`, opcao.preco, "Adicionar")}
                    </div>`).join("")}
            </div>
            ${kit.aviso ? `<p class="kit-warning">${kit.aviso}</p>` : ""}
        </div>
    </article>`).join("");

buscar("#pieceGrid").innerHTML = pecas.map((peca) => `
    <article class="piece">
        <img src="${peca.foto}" alt="${peca.nome}" loading="lazy">
        <h3>${peca.nome}</h3>
        <p>${peca.descricao}</p>
        ${peca.tamanhos
            ? `<div class="piece-sizes">${peca.tamanhos.map((tamanho) =>
                botaoAdicionar(`${peca.nome} ${tamanho.nome.toLowerCase()}`, tamanho.preco, `${tamanho.nome}: ${precoTexto(tamanho.preco)}`)).join("")}</div>`
            : `<p class="piece-price">${precoTexto(peca.preco)}</p>
               ${botaoAdicionar(peca.nome, peca.preco, "Adicionar")}`}
    </article>`).join("");

const abas = document.querySelectorAll(".tab");

abas.forEach((aba) => {
    aba.addEventListener("click", () => {
        if (aba.getAttribute("aria-pressed") === "true") return;

        animarAltura(buscar("#paineis"), () => {
            abas.forEach((outra) => {
                const ativa = outra === aba;
                outra.setAttribute("aria-pressed", ativa);
                buscar(`#painel-${outra.dataset.tab}`).hidden = !ativa;
            });
        });

        if (!menosMovimento.matches) {
            buscar(`#painel-${aba.dataset.tab}`).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: "ease-out" });
        }
    });
});


// ============================================
// PEDIDO
// ============================================

const pedido = new Map(); // nome -> { preco, quantidade }
const formulario = buscar("#orderForm");

function mudarQuantidade(nome, diferenca, preco = null) {
    const item = pedido.get(nome) || { preco, quantidade: 0 };
    item.quantidade += diferenca;

    if (item.quantidade > 0) pedido.set(nome, item);
    else pedido.delete(nome);

    animarAltura(buscar(".order-list"), mostrarPedido);
}

function resumoValor() {
    const itens = [...pedido.values()];
    const total = itens.reduce((soma, item) => soma + (item.preco ?? 0) * item.quantidade, 0);
    const temConsulta = itens.some((item) => item.preco === null);

    if (!itens.length) return "";
    if (!total) return "Valor a consultar";
    return temConsulta ? `${reais(total)} + itens a consultar` : reais(total);
}

function mostrarPedido() {
    const quantidade = [...pedido.values()].reduce((soma, item) => soma + item.quantidade, 0);

    buscar("#orderItems").innerHTML = [...pedido].map(([nome, item]) => `
        <li>
            <span class="order-name">${nome}<small>${precoTexto(item.preco)}</small></span>
            <span class="qty">
                <button type="button" data-item="${nome}" data-change="-1" aria-label="Tirar um: ${nome}">−</button>
                <b>${item.quantidade}</b>
                <button type="button" data-item="${nome}" data-change="1" aria-label="Mais um: ${nome}">+</button>
            </span>
        </li>`).join("");

    const linhas = [];
    if (quantidade) linhas.push(`Total: ${resumoValor()}`);
    if (corEscolhida) linhas.push(`Cores: ${corEscolhida}`);
    buscar("#orderTotal").textContent = linhas.join("\n");

    buscar("#orderEmpty").hidden = quantidade > 0;
    buscar("#floatOrder").hidden = quantidade === 0;
    buscar("#floatWhats").hidden = quantidade > 0;

    document.querySelectorAll(".order-count").forEach((contador) => {
        contador.textContent = quantidade;
        contador.hidden = quantidade === 0;
    });
}

document.addEventListener("click", (evento) => {
    const adicionar = evento.target.closest("[data-add]");
    if (adicionar) {
        const preco = adicionar.dataset.price;
        mudarQuantidade(adicionar.dataset.add, 1, preco === "" ? null : Number(preco));
        adicionar.dataset.texto ||= adicionar.textContent;
        adicionar.textContent = "Adicionado";
        clearTimeout(adicionar.espera);
        adicionar.espera = setTimeout(() => { adicionar.textContent = adicionar.dataset.texto; }, 1500);
    }

    const miniatura = evento.target.closest("[data-photo]");
    if (miniatura) {
        const { photo, caption, kit } = miniatura.dataset;
        const caixa = miniatura.closest(".kit-photos");
        const grande = caixa.querySelector(".kit-main");
        grande.src = photo;
        grande.alt = `${kit}: ${caption}`;
        caixa.querySelector(".kit-caption").textContent = caption;
        caixa.querySelectorAll("[data-photo]").forEach((outra) => outra.setAttribute("aria-pressed", outra === miniatura));
    }

    const quantidade = evento.target.closest("[data-change]");
    if (quantidade) {
        const { item, change } = quantidade.dataset;
        mudarQuantidade(item, Number(change));
        // A lista é refeita: devolve o foco para quem usa o teclado.
        const mesmo = [...document.querySelectorAll("[data-change]")]
            .find((botao) => botao.dataset.item === item && botao.dataset.change === change);
        if (mesmo) mesmo.focus();
    }

    const modo = evento.target.closest("[data-mode]");
    if (modo) {
        formulario.elements.modo.value = modo.dataset.mode;
        mostrarLocal();
        buscar("#pedido").scrollIntoView();
    }
});

function mostrarLocal() {
    animarAltura(buscar(".order-fields"), () => {
        buscar("#placeField").hidden = formulario.elements.modo.value === "Pegue e Monte";
    });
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
    if (corEscolhida) linhas.push(`*Cores:* ${corEscolhida}`);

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


// ============================================
// ROLAGEM: CABEÇALHO, BARRA E BOTÃO FLUTUANTE
// ============================================

const cabecalho = buscar("#topo");
const raiz = document.documentElement;
let ultimaPosicao = window.scrollY;
let esperaBarra;

function acenderBarra() {
    raiz.classList.add("rolando");
    clearTimeout(esperaBarra);
    esperaBarra = setTimeout(() => raiz.classList.remove("rolando"), 900);
}

window.addEventListener("scroll", () => {
    const posicao = Math.max(0, window.scrollY);
    const diferenca = posicao - ultimaPosicao;
    acenderBarra();

    if (posicao < 100) {
        cabecalho.classList.remove("escondido");
        ultimaPosicao = posicao;
    } else if (Math.abs(diferenca) > 8) {
        // Ignora tremidas pequenas e não some com o menu aberto.
        cabecalho.classList.toggle("escondido", diferenca > 0 && !menu.classList.contains("open"));
        ultimaPosicao = posicao;
    }
}, { passive: true });

// A barra também acende quando o mouse chega perto dela.
window.addEventListener("mousemove", (evento) => {
    if (evento.clientX > window.innerWidth - 40) acenderBarra();
}, { passive: true });

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("open")) {
        abrirMenu(false);
        botaoMenu.focus();
    }
});

// Esconde o botão flutuante no pedido e no rodapé, que já têm botão próprio.
const areasVisiveis = new Set();
const vigia = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) areasVisiveis.add(entrada.target);
        else areasVisiveis.delete(entrada.target);
    });
    document.body.classList.toggle("sem-flutuante", areasVisiveis.size > 0);
}, { rootMargin: "0px 0px -30% 0px" });

vigia.observe(buscar("#pedido"));
vigia.observe(buscar("#rodape"));
