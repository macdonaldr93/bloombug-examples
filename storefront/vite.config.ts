import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // react-money checks values with isMoney(); Money from a second copy of
  // @bloombug/money fails it (MoneyText throws), so force one copy.
  resolve: { dedupe: ['@bloombug/money'] },
});
