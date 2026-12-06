import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fontes servidas pelo proprio site: sem a ida e volta ao Google Fonts antes
// de baixar cada arquivo, o texto aparece mais cedo em rede lenta.
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/fraunces/opsz-italic.css'
import '@fontsource-variable/instrument-sans/wght.css'
import '@fontsource-variable/instrument-sans/wght-italic.css'
import '@fontsource-variable/jetbrains-mono/wght.css'

import App from './App'
import './styles/global.css'

const container = document.getElementById('root')

if (!container) {
  throw new Error('Elemento #root nao encontrado no index.html')
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
