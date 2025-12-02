import React from 'react'
import ReactDOM from 'react-dom/client'
import { Demos } from './pages/Demos.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Demos />
  </React.StrictMode>,
)
