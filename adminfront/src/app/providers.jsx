import React, { useEffect } from 'react';
import { Provider, useSelector } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import { applyTheme } from '../store/slices/themeSlice';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function ThemeInitializer({ children }) {
  const themeMode = useSelector((state) => state.theme.mode);
  
  useEffect(() => {
    applyTheme(themeMode);
  }, [themeMode]);

  return children;
}

export const Providers = ({ children }) => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ThemeInitializer>
            {children}
            <Toaster 
              position="top-right"
              toastOptions={{
                className: 'font-semibold text-xs',
                style: {
                  background: 'var(--card)',
                  color: 'var(--foreground)',
                  border: '1px solid var(--border)',
                },
              }}
            />
          </ThemeInitializer>
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
};

export default Providers;
