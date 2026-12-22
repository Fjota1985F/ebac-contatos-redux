import styled, { createGlobalStyle } from 'styled-components'

export const Global = createGlobalStyle`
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
export const Formulario = styled.form`
  background:white; padding:24px; border-radius:18px; display:grid; gap:14px;
  label { display:grid; gap:6px; font-weight:600 }
  input { min-width:0; width:100%; border:1px solid #a0aec5; font-weight:400 }
`
export const Cartao = styled.article`
  border-top:1px solid #ccd4e4; padding:18px 0; display:flex;
  align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;
  p { margin:0; overflow-wrap:anywhere; max-width:100% }
  strong { font-size:20px }
`
