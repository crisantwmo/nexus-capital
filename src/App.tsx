// src/App.tsx
import { AssetsProvider } from './context/AssetsContext';
import { AppRouter } from './router';

function App() {
  return (
    <AssetsProvider>
      <AppRouter />
    </AssetsProvider>
  );
}

export default App;