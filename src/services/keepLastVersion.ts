import { PHASE_PRODUCTION_BUILD } from 'next/constants';

// No site publicado, repassa o erro: assim o Next mantém no ar a última versão boa da página.
// No build e no desenvolvimento não há versão anterior, então a página segue sem esses dados.
export const keepLastVersion = (error: unknown) => {
  const isBuilding = process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD;
  if (process.env.NODE_ENV === 'production' && !isBuilding) throw error;
};
