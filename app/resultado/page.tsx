'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { loadFramework } from '@/lib/framework';
import { QuizResult, SkillsFramework } from '@/lib/types';
import ResultView from '@/components/ResultView';

export default function ResultadoPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [roleId, setRoleId] = useState<string | null>(null);
  const [framework, setFramework] = useState<SkillsFramework | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedResult = sessionStorage.getItem('lastResult');
    const savedRoleId = sessionStorage.getItem('lastRoleId');

    if (!savedResult || !savedRoleId) {
      setError('No hay resultado. Completa el quiz primero.');
      return;
    }

    try {
      const parsed = JSON.parse(savedResult);
      setResult(parsed);
      setRoleId(savedRoleId);
    } catch (err) {
      setError('Error al cargar el resultado.');
    }
  }, []);

  useEffect(() => {
    if (!result || !roleId) return;

    loadFramework()
      .then(setFramework)
      .catch((err) => {
        console.error('Failed to load framework:', err);
        setError('No se pudo cargar el contenido.');
      });
  }, [result, roleId]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-purple-900 p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Error</h1>
          <p className="text-gray-300 mb-6">{error}</p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  if (!result || !roleId || !framework) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-purple-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-purple-500 mx-auto mb-4" />
          <p className="text-gray-300">Cargando resultado...</p>
        </div>
      </div>
    );
  }

  const role = framework.roles[decodeURIComponent(roleId)];

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-purple-900 p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Rol no encontrado</h1>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return <ResultView result={result} role={role} framework={framework} />;
}
