import React from 'react'
import { Formulario } from '../styles'

export default function FormularioContato({ dados, onChange, onSubmit, onCancel }) {
  const campo = chave => ({
    value: dados[chave], required: true, name: chave,
    onChange: event => onChange({ ...dados, [chave]: event.target.value })
  })
  return (
    <Formulario onSubmit={onSubmit}>
      <label>Nome completo<input {...campo('nome')} pattern=".*\S.*" /></label>
      <label>E-mail<input type="email" {...campo('email')} /></label>
      <label>Telefone<input type="tel" {...campo('telefone')} pattern=".*[0-9].*" /></label>
      <div>
        <button type="submit">{dados.id ? 'Salvar alterações' : 'Adicionar contato'}</button>
        {dados.id && <button type="button" onClick={onCancel}>Cancelar</button>}
      </div>
    </Formulario>
  )
}
