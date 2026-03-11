const urlBase = 'http://localhost:3000';
export const api = {
    async mostrarPensamentos() {
        try {
            const res = await axios.get(`${urlBase}/pensamentos`);
            return await res.data
        } catch (error) {
            console.error(error);
        }
    },

    async addPensamento(p) {
        try {
            const res = await axios.post(`${urlBase}/pensamentos`, p);
            return await res.data
        } catch (error) {
            console.error(error);
        }
    },

    async buscarPensamentoId(pId) {
        try {
            const res = await axios.get(`${urlBase}/pensamentos/${pId}`);
            return await res.data
        } catch (error) {
            console.error(error);
        }
    },

    async editarPensamento(p) {
        try {
            const res = await axios.put(`${urlBase}/pensamentos/${p.id}`, p)
            return await res.data
        }

        catch (error) {
            console.error(error);
        }
    },

    async deletarPensamento(p) {
        try {
            const res = await axios.delete(`${urlBase}/pensamentos/${p.id}`)
        }
        catch (error){
            console.error(error)
        }
    }
};
