import { api } from "./api.js";

export const ui = {
    async renderPensamentos() {
        const listaPensamentos = document.getElementById("listaPensamentos");
        try {
            const pensamentos = await api.getPensamentos();
            pensamentos.forEach(p => ui.adicionarPensamento(p));
        } catch { }
    },

    adicionarPensamento(p) {
        const listaPensamentos = document.getElementById("listaPensamentos");
        const li = document.createElement('li')
        li.setAttribute('data-id', p.id)
        li.classList.add('liPensamento')

        const iconeApas = document.createElement('img');
        iconeApas.setAttribute('src', 'assets/imagens/aspasAzuis.png');
        iconeApas.classList.add('iconeAspas')

        const pensamentoConteudo = document.createElement('div');
        pensamentoConteudo.textContent = p.conteudo;
        pensamentoConteudo.classList.add('pensamentoConteudo')

        const pensamentoAutoria = document.createElement('div');
        pensamentoAutoria.textContent = p.autoria;
        pensamentoAutoria.classList.add('pensamentoAutoria')

        li.appendChild(iconeApas);
        li.appendChild(pensamentoConteudo);
        li.appendChild(pensamentoAutoria);
        listaPensamentos.appendChild(li);
    }
};
