document.addEventListener('click', function (evento) {
    const ancora = evento.target.closest('.ancora');

    if (!ancora) return;

    evento.preventDefault();

    const alvo = ancora.getAttribute('href');
    const caixa = document.querySelector(alvo);
    const caixasDetalhes = document.querySelectorAll('details');

    if (caixa) {
        const estavaAberta = caixa.hasAttribute('open');

        for (let i = 0; i < caixasDetalhes.length; i++) {
            caixasDetalhes[i].removeAttribute('open');
        }

        if (!estavaAberta) {
            caixa.setAttribute('open', '');
        }
    }
});

const CHAVE_FAVORITOS = 'projeto4b_livros_favoritos';

function lerFavoritos() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS));

        return Array.isArray(dados) ? dados : [];

    } catch (erro) {
        return [];
    }
}

function salvarFavoritos(favoritos) {
    try {
        localStorage.setItem(
            CHAVE_FAVORITOS,
            JSON.stringify(favoritos)
        );

    } catch (erro) {
        console.error('Erro ao salvar favoritos.', erro);
    }
}

function atualizarEstrela(card, favoritado) {

    const botao = card.querySelector('.fav-btn');
    const estrela = card.querySelector('.fav-img');

    if (!botao || !estrela) return;

    if (favoritado) {

        card.classList.add('fav');

        estrela.src = 'Imagens/estrelaamarela.png';

        botao.setAttribute('aria-label', 'Remover dos favoritos');
        botao.setAttribute('aria-pressed', 'true');

    } else {

        card.classList.remove('fav');

        estrela.src = 'Imagens/estrelabranca.png';

        botao.setAttribute('aria-label', 'Adicionar aos favoritos');
        botao.setAttribute('aria-pressed', 'false');
    }
}

function atualizarMensagemVazia() {

    const lista = document.getElementById('lista-favoritos');

    const mensagem = document.getElementById(
        'mensagem-sem-favoritos'
    );

    if (!lista || !mensagem) return;

    mensagem.hidden =
        lista.querySelectorAll('.card').length > 0;
}
function carregarFavoritos() {

    const lista = document.getElementById('lista-favoritos');

    if (!lista) return;

    lista.innerHTML = '';

    const favoritos = lerFavoritos();

    for (let i = 0; i < favoritos.length; i++) {

        const favorito = favoritos[i];

        if (!favorito || typeof favorito.html !== 'string') {
            continue;
        }

        const modelo = document.createElement('template');

        modelo.innerHTML = favorito.html.trim();

        const card = modelo.content.firstElementChild;

        if (!card || !card.classList.contains('card')) {
            continue;
        }

        atualizarEstrela(card, true);

        lista.appendChild(card);
    }

    atualizarMensagemVazia();
}
const favoritosSalvos = lerFavoritos();

const idsFavoritos = favoritosSalvos.map(function (favorito) {
    return favorito.id;
});

const cardsDaPagina = document.querySelectorAll('.biblioteca .card');

for (let i = 0; i < cardsDaPagina.length; i++) {

    const card = cardsDaPagina[i];

    if (card.closest('#lista-favoritos')) continue;

    atualizarEstrela(
        card,
        idsFavoritos.includes(card.id)
    );
}
document.addEventListener('click', function (evento) {

    const botao = evento.target.closest('.fav-btn');

    if (!botao) return;

    evento.preventDefault();

    const card = botao.closest('.card');

    if (!card) return;

    const estaNaPaginaFavoritos =
        Boolean(card.closest('#lista-favoritos'));

    const favoritos = lerFavoritos();

    const jaEstaFavoritado = card.classList.contains('fav');

    if (jaEstaFavoritado) {

        atualizarEstrela(card, false);

        const atualizados = favoritos.filter(function (favorito) {
            return favorito.id !== card.id;
        });

        salvarFavoritos(atualizados);

        // Remove o cartão imediatamente da página Bookmark.
        if (estaNaPaginaFavoritos) {

            card.remove();

            atualizarMensagemVazia();
        }

    } else {


        atualizarEstrela(card, true);

        const atualizados = favoritos.filter(function (favorito) {
            return favorito.id !== card.id;
        });

        atualizados.push({

            id: card.id,

            html: card.outerHTML

        });

        salvarFavoritos(atualizados);
    }
});

carregarFavoritos();

//Código do continuar lendo//

const CHAVE_LEITURA_ATUAL = 'projeto4b_leitura_atual';

function lerLeituraAtual() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE_LEITURA_ATUAL));
        return Array.isArray(dados) ? dados : [];
    } catch (erro) {
        return [];
    }
}

function salvarLeituraAtual(lista) {
    try {
        localStorage.setItem(CHAVE_LEITURA_ATUAL, JSON.stringify(lista));
    } catch (erro) {
        console.error('Erro ao salvar leitura atual.', erro);
    }
}

// 1. Ao clicar no link do livro, adiciona APENAS a tag "leitura-atual"
document.addEventListener('click', function (evento) {
    const link = evento.target.closest('.card a');

    // Ignora cliques no botão de favoritar ou nas âncoras
    if (!link || link.closest('.fav-btn') || link.classList.contains('ancora')) return;

    const card = link.closest('.card');
    if (!card || !card.id) return;

    // Adiciona a tag sem mexer nos favoritos
    card.classList.add('leitura-atual');
    card.setAttribute('data-tag', 'leitura-atual');

    const leituraAtual = lerLeituraAtual();
    
    // Remove se já existir para não duplicar
    const atualizados = leituraAtual.filter(function (item) {
        return item.id !== card.id;
    });

    atualizados.push({
        id: card.id,
        html: card.outerHTML
    });

    salvarLeituraAtual(atualizados);
});

// 2. Mantém a tag 'leitura-atual' nos cards ao recarregar a página
const leiturasSalvas = lerLeituraAtual();
const idsLeituraAtual = leiturasSalvas.map(item => item.id);

document.querySelectorAll('.biblioteca .card').forEach(card => {
    if (idsLeituraAtual.includes(card.id)) {
        card.classList.add('leitura-atual');
        card.setAttribute('data-tag', 'leitura-atual');
    }
});

// 3. Carrega os cards na sua nova página

function atualizarMensagemLeitura() {
    const lista = document.getElementById('continuar-lendo');
    const mensagem = document.getElementById('mensagem-sem-leitura');

    if (!lista || !mensagem) return;

    mensagem.hidden = lista.querySelectorAll('.card').length > 0;
}

function carregarLeituraAtual() {
    const listaNovaPagina = document.getElementById('continuar-lendo');

    if (!listaNovaPagina) return;

    listaNovaPagina.innerHTML = '';
    const leituraAtual = lerLeituraAtual();

    leituraAtual.forEach(item => {
        if (!item || typeof item.html !== 'string') return;

        const modelo = document.createElement('template');
        modelo.innerHTML = item.html.trim();
        const card = modelo.content.firstElementChild;

        if (card && card.classList.contains('card')) {
            // evita botão duplicado caso o card salvo já tenha um
            if (!card.querySelector('.remover-btn')) {
                const botao = document.createElement('button');
                botao.type = 'button';
                botao.className = 'remover-btn';
                botao.textContent = 'Remover da lista';
                card.appendChild(botao);
            }

            listaNovaPagina.appendChild(card);
        }
    });

    atualizarMensagemLeitura();
}

// 4. Remover um livro da lista de leituras atuais

function removerLeituraAtual(id) {
    const atualizados = lerLeituraAtual().filter(function (item) {
        return item.id !== id;
    });

    salvarLeituraAtual(atualizados);
}

document.addEventListener('click', function (evento) {
    const botao = evento.target.closest('.remover-btn');

    if (!botao) return;

    const card = botao.closest('.card');

    if (!card) return;

    removerLeituraAtual(card.id);
    card.remove();
    atualizarMensagemLeitura();
});

carregarLeituraAtual();