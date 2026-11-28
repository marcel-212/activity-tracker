import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import { Provider } from 'react-redux'
import { store } from './api/store.ts';
import ToastProvider from './components/ToastProvider.tsx';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App/>
      <ToastProvider/>
    </Provider>
  </StrictMode>,
)
