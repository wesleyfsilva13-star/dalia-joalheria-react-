import { api } from './api';
import type { Produto } from '../types/Produto';

const produtoService = {
    async listar(): Promise<Produto[]>{
        const resposta = await api.get<Produto[]>('/produtos')
        return resposta.data
    },
};

export default produtoService;