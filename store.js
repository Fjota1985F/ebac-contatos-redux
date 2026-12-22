import { createSlice, configureStore } from '@reduxjs/toolkit'

const contatos = createSlice({
  name: 'contatos',
  initialState: [],
  reducers: {
    salvar(lista, { payload }) {
      const i = lista.findIndex(item => item.id === payload.id)
      if (i < 0) lista.push(payload)
      else lista[i] = payload
    },
    remover: (lista, { payload }) => lista.filter(item => item.id !== payload)
  }
})

export const { salvar, remover } = contatos.actions
export const store = configureStore({ reducer: contatos.reducer })
