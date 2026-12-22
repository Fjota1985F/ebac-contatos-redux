import { store, salvar, remover } from './src/redux/store.js'
import assert from 'node:assert/strict'
const item = {id:1, nome:'Eva Reis', telefone:'1111111111', email:'eva@example.org'}
store.dispatch(salvar(item))
assert.deepEqual(store.getState(), [item])
store.dispatch(salvar({...item, nome:'Eva Lima'}))
assert.equal(store.getState().length, 1)
assert.equal(store.getState()[0].nome,'Eva Lima')
store.dispatch(remover(1))
assert.deepEqual(store.getState(), [])
