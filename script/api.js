export const api = {
    async mostrarPensamentos() {
        try {
            const res = await fetch("http://localhost:3000/pensamentos");
            return res.json();
        } catch (error) {
            console.error(error);
        }
    },

    async addPensamento(p) {
        try {
            const res = await fetch("http://localhost:3000/pensamentos", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                },
                body: JSON.stringify(p),
            });
            return res.json();
        } catch (error) {
            console.error(error);
        }
    },

    async buscarPensamentoId(pId) {
        try {
            const res = await fetch(`http://localhost:3000/pensamentos/${pId}`);
            return res.json();
        } catch (error) {
            console.error(error);
        }
    },

    async editarPensamento(p) {
        try {
            const res = await fetch(`http://localhost:3000/pensamentos/${p.id}`, {
                method: 'put',
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify(p)
            })
            return res.json();
        }

        catch (error) {
            console.error(error);
        }
    },

    async deletarPensamento(p) {
        try {
            const res = await fetch(`http://localhost:3000/pensamentos/${p.id}`, {
                method: 'delete'
            })
        }
        catch (error){
            console.error(error)
        }
    }
};
