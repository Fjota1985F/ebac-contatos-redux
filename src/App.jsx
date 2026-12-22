import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Global } from './styles'
import { salvar, remover } from './redux/store'
import Contato from './components/Contato'
import FormularioContato from './components/FormularioContato'

const vazio = { nome:'', email:'', telefone:'' }

export default function Agenda() {
  const lista = useSelector(state => state)
  const dispatch = useDispatch()
  const [dados, editar] = useState(vazio)
  function enviar(e) {
    e.preventDefault()
    dispatch(salvar({
      id: dados.id ?? crypto.randomUUID(),
      nome: dados.nome.trim(), email: dados.email.trim(), telefone: dados.telefone.trim()
    }))
    editar(vazio)
  }
  function excluir(id) {
    dispatch(remover(id))
    if (dados.id === id) editar(vazio)
  }

  return <>
    <Global />
    <h1>Agenda de contatos</h1>
    <FormularioContato dados={dados} onChange={editar} onSubmit={enviar}
      onCancel={() => editar(vazio)} />
    <h2 aria-live="polite">Contatos ({lista.length})</h2>
    {!lista.length && <p>Adicione seu primeiro contato no formulário acima.</p>}
    {lista.map(item => <Contato key={item.id} item={item} onEditar={editar}
      onRemover={excluir} />)}
  </>
}
