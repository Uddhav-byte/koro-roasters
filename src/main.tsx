import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import './styles/animations.css';
import { ToastProvider } from '@/hooks/useToast';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { CheckoutProvider } from '@/context/CheckoutContext';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <WishlistProvider>
        <CheckoutProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </CheckoutProvider>
      </WishlistProvider>
    </ToastProvider>
  </StrictMode>,
);
