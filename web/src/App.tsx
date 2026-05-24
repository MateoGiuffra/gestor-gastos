import Layout from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import Categories from '@/pages/Categories';
import AccountsPage from '@/pages/AccountsPage';
import TransactionsPage from '@/pages/TransactionsPage';
import ImportPage from '@/pages/ImportPage';
import Login from '@/pages/Login';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { RefetchProvider } from '@/context/RefetchContext';

function App() {
  const { user, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-[#050805] flex items-center justify-center text-emerald-500">
        Cargando...
      </div>
    );
  }

  const isAuthenticated = !!user;

  return (
    <RefetchProvider>
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            isAuthenticated ? <Layout /> : <Navigate to="/login" />
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="accounts" element={<AccountsPage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="categories" element={<Categories />} />
          <Route path="import" element={<ImportPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
    </RefetchProvider>
  );
}

export default App;
