import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Contato {
    id: string;
    nome: string;
    email: string;
    telefone: string;
    }

interface ContatosState {
    contatos: Contato[];
}

const initialState: ContatosState = {
    contatos: [
        {
        id: "1",
        nome: "Igor Viana",
        email: "igor@example.com",
        telefone: "11999999999",
        },
    ],
    };

const contatosSlice = createSlice({
    name: "contatos",
    initialState,
    reducers: {
        adicionarContato: (state, action: PayloadAction<Omit<Contato, "id">>) => {
        const novoContato = { id: String(Date.now()), ...action.payload };
        state.contatos.push(novoContato);
        },
        editarContato: (state, action: PayloadAction<Contato>) => {
        const index = state.contatos.findIndex(c => c.id === action.payload.id);
        if (index >= 0) state.contatos[index] = action.payload;
        },
        removerContato: (state, action: PayloadAction<string>) => {
        state.contatos = state.contatos.filter(c => c.id !== action.payload);
        },
    },
});

export const { adicionarContato, editarContato, removerContato } = contatosSlice.actions;
export default contatosSlice.reducer;
