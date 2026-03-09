// components/VerTodosButton.js
'use client';

import { useRouter } from 'next/navigation';
import TablaUltimosRegistros from './TablaUltimosRegistros';

export default function VerTodosButton({ egresados }) {
  const router = useRouter();

  return (
    <TablaUltimosRegistros
      egresados={egresados}
      onVerTodos={() => router.push('/dashboard/egresados')}
    />
  );
}
