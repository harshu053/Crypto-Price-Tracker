import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppHeader from './components/common/app-header';
import MarketsPage from './pages/markets-page';
import DetailPage from './pages/detail-page';

export default function App() {
  return (
    <BrowserRouter>
      <AppHeader />
      <Routes>
        <Route path="/" element={<Navigate to="/markets" replace />} />
        <Route path="/markets" element={<MarketsPage />} />
        <Route path="/markets/:symbol" element={<DetailPage />} />
        <Route path="*" element={<Navigate to="/markets" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
