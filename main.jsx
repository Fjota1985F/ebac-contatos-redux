import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider, useSelector, useDispatch } from 'react-redux'
import styled, { createGlobalStyle } from 'styled-components'
import { store, salvar, remover } from './store'

const Global = createGlobalStyle`
  * { box-sizing:border-box }
  body { background:#f3f5fb; color:#182c4d; font:16px/1.5 system-ui; margin:0 }
  main { max-width:850px; margin:auto; padding:4vh 5vw }
  h1 { font-size:clamp(30px,5vw,48px); letter-spacing:-.04em }
  button, input { font:inherit; border-radius:8px; padding:10px 14px }
  button { cursor:pointer; border:0; background:#e1e9fb; color:#183e92; margin:4px }
  button:hover { filter:brightness(.94) }
  button[type=submit] { background:#234dae; color:white }
  button[data-delete] { background:#ffede8; color:#952819 }
`
const Formulario = styled.form`
  background:white; padding:24px; border-radius:18px; display:grid; gap:14px;
  label { display:grid; gap:6px; font-weight:600 }
  input { min-width:0; width:100%; border:1px solid #a0aec5; font-weight:400 }
`
const Cartao = styled.article`
  border-top:1px solid #ccd4e4; padding:18px 0; display:flex;
  align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;
  p { margin:0; overflow-wrap:anywhere; max-width:100% }
  strong { font-size:20px }
`
const vazio = { nome:'', email:'', telefone:'' }

function Agenda() {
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
  const campo = chave => ({
    value:dados[chave], required:true, name:chave,
    onChange:e => editar({...dados, [chave]:e.target.value})
  })
  return <>
    <Global />
    <h1>Agenda de contatos</h1>
    <Formulario onSubmit={enviar}>
      <label>Nome completo<input {...campo('nome')} pattern=".*\S.*" /></label>
      <label>E-mail<input type="email" {...campo('email')} /></label>
      <label>Telefone<input type="tel" {...campo('telefone')} pattern=".*[0-9].*" /></label>
      <div>
        <button type="submit">{dados.id ? 'Salvar alterações' : 'Adicionar contato'}</button>
        {dados.id && <button type="button" onClick={() => editar(vazio)}>Cancelar</button>}
      </div>
    </Formulario>
    <h2 aria-live="polite">Contatos ({lista.length})</h2>
    {!lista.length && <p>Adicione seu primeiro contato no formulário acima.</p>}
    {lista.map(item => <Cartao key={item.id}>
      <p><strong>{item.nome}</strong><br/>{item.email}<br/>{item.telefone}</p>
      <div>
        <button onClick={() => editar(item)}>Editar</button>
        <button data-delete onClick={() => {
          dispatch(remover(item.id))
          if (dados.id === item.id) editar(vazio)
        }}>Remover</button>
      </div>
    </Cartao>)}
  </>
}

createRoot(document.getElementById('app')).render(<Provider store={store}><Agenda /></Provider>)
