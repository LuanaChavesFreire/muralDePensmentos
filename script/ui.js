import { api } from "./api.js";

export const ui = {
    async preencherFormulario(pId) {
        const pensamento = await api.buscarPensamentoId(pId)
        document.getElementById('pensamentoId').value = pensamento.id
        document.getElementById('pensamentoConteudo').value = pensamento.conteudo
        document.getElementById('pensamentoAutoria').value = pensamento.autoria

    },

    async renderPensamentos() {
        const listaPensamentos = document.getElementById("listaPensamentos");
        const msgVazia = document.getElementById('mensagemVazia')
        listaPensamentos.innerHTML = "";

        try {
            const pensamentos = await api.mostrarPensamentos();
            
            if (pensamentos.length === 0) {
                msgVazia.style.display = 'block'
            }
            else {
                // Limpar lista anterior
                msgVazia.style.display = 'none'
                pensamentos.forEach(p => ui.adicionarPensamento(p));
            }
        } catch (error) {
            console.error(error)
        }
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

        const btnEditar = document.createElement('button')
        btnEditar.classList.add('botaoEditar')
        btnEditar.onclick = () => ui.preencherFormulario(p.id)

        const iconEditar = document.createElement('img')
        iconEditar.setAttribute('src', 'assets/imagens/iconeEditar.png')
        btnEditar.appendChild(iconEditar)


        const btnDelete = document.createElement('button')
        btnDelete.classList.add('botaoExcluir')
        btnDelete.onclick = async () => await api.deletarPensamento(p);

        const iconDelete = document.createElement('img');
        iconDelete.setAttribute('src', 'assets/imagens/iconeExcluir.png')
        btnDelete.appendChild(iconDelete)

        const icones = document.createElement('div')
        icones.classList.add('icones')
        icones.appendChild(btnEditar)
        icones.appendChild(btnDelete)

        li.appendChild(iconeApas);
        li.appendChild(pensamentoConteudo);
        li.appendChild(pensamentoAutoria);
        li.appendChild(icones)
        listaPensamentos.appendChild(li);
    }
};
