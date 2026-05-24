import { useParams, Navigate } from 'react-router-dom';
import Detail from '../../components/detail';
import { ALL_SYMBOLS } from '../../constants/symbols.constants';

export default function DetailPage() {
  const { symbol } = useParams<{ symbol: string }>();

  if (!symbol || !ALL_SYMBOLS.includes(symbol.toUpperCase())) {
    return <Navigate to="/markets" replace />;
  }

  return <Detail symbol={symbol.toUpperCase()} />;
}
