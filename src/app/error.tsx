'use client';

import { WrapperMain } from '@components/commons/Main';
import { ErrorScreen } from '@components/screens/Error/ErrorScreen';

interface ErrorPageProps {
  error: unknown;
  retry: () => void;
}

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  return (
    <WrapperMain>
      <ErrorScreen error={error} retry={retry} />
    </WrapperMain>
  );
}
