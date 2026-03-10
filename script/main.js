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
    const formularioPensamento = event.target;
    const btnSubmit = formularioPensamento.querySelector('button[type="submit"]');
    const autoria = document.getElementById("pensamentoAutoria").value.trim();
    const conteudo = document.getElementById("pensamentoConteudo").value.trim();
    // const idElement = document.getElementById("pensamentoId");
    const id = document.getElementById("pensamentoId").value;

    if (!conteudo || !autoria) {
        alert("Preencha todos os campos");
        return;
    }

    btnSubmit.disabled = true;

    try {
        if (id) {
            await api.editarPensamento({ id, conteudo, autoria });
        } else {
            const novoPensamento = await api.addPensamento({ conteudo, autoria });
            ui.adicionarPensamento(novoPensamento);
        }
        formularioPensamento.reset();
        id.value = "";
    } catch (error) {
        console.error(error);
    } finally {
        btnSubmit.disabled = false;
    }
}
