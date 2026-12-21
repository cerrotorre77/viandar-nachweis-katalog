import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ViewModeProvider } from './components/ViewMode.jsx';
import Header from './components/Header.jsx';
import { Footer } from './components/Common.jsx';
import Start from './pages/Start.jsx';
import Nachweise from './pages/Nachweise.jsx';
import NachweisDetail from './pages/NachweisDetail.jsx';
import UseCasePage from './pages/UseCasePage.jsx';
import GapBoard from './pages/GapBoard.jsx';
import Standardisierung from './pages/Standardisierung.jsx';
import WalletPage from './pages/WalletPage.jsx';
import Dvs4u from './pages/Dvs4u.jsx';
import Dvs4uArchitektur from './pages/Dvs4uArchitektur.jsx';
import EcosystemCatalog from './pages/EcosystemCatalog.jsx';
import DiscoveryCatalog from './pages/DiscoveryCatalog.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ViewModeProvider>
      <div className="app">
        <ScrollToTop />
        <Header />
        <main className="container page">
          <Routes>
            <Route path="/" element={<Start />} />
            <Route path="/nachweise" element={<Nachweise />} />
            <Route path="/nachweise/:id" element={<NachweisDetail />} />
            <Route path="/use-cases/:id" element={<UseCasePage />} />
            <Route path="/standardisierung" element={<Standardisierung />} />
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/dvs4u" element={<Dvs4u />} />
            <Route path="/dvs4u/architektur" element={<Dvs4uArchitektur />} />
          <Route path="/ecosystem-catalog" element={<EcosystemCatalog />} />
            <Route path="/discovery-catalog" element={<DiscoveryCatalog />} />
            <Route path="/gap-board" element={<GapBoard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ViewModeProvider>
  );
}
