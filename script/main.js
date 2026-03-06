import { api } from "./api.js";
import { ui } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    ui.renderPensamentos();

    const formularioPensamento = document.getElementById("pensamentoForm");
    formularioPensamento.addEventListener("submit", manipularSubmit);

    const btnCancelar = document.getElementById("botaoCancelar");
    btnCancelar.addEventListener("click", () => {
        formularioPensamento.reset();
    });
});

async function manipularSubmit(event) {
    event.preventDefault();
    const autoria = document.getElementById("pensamentoAutoria").value.trim();
    const conteudo = document.getElementById("pensamentoConteudo").value.trim();

    try {
        await api.addPensamento({ conteudo, autoria });
        ui.renderPensamentos();
    } catch {
        alert("erro ao salvar pensamento");
    }
}
