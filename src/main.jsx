import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import Agenda from './App'
import { store } from './redux/store'

createRoot(document.getElementById('app')).render(
  <Provider store={store}><Agenda /></Provider>
)
