export const api = {
    async getPensamentos() {
        try {
            const res = await fetch("http://localhost:3000/pensamentos");
            return res.json();
        } catch {
            alert("erro ao buscar pensamentos");
            throw error;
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
        } catch {
            alert("erro ao buscar pensamentos");
            throw error;
        }
    },
};
