'use client';

import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { loadFramework } from '@/lib/framework';
import { computeQuizResult } from '@/lib/scoring';
import { SkillsFramework } from '@/lib/types';
import QuizFlow from '@/components/QuizFlow';

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();
  const roleId = params.role as string;

  const [framework, setFramework] = useState<SkillsFramework | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadFramework()
      .then(setFramework)
      .catch((err) => {
        console.error('Failed to load framework:', err);
        setError('No se pudo cargar el contenido. Intenta recargar.');
      });
  }, []);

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

  if (!framework) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-purple-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-purple-500 mx-auto mb-4" />
          <p className="text-gray-300">Cargando cuestionario...</p>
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
          <p className="text-gray-300 mb-6">El rol que buscas no existe.</p>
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

  const handleQuizComplete = (answers: Record<number, number>) => {
    // Calcular resultado
    const result = computeQuizResult(role, answers);

    // Guardar en sessionStorage para la página de resultado
    sessionStorage.setItem('lastResult', JSON.stringify(result));
    sessionStorage.setItem('lastRoleId', roleId);

    // Navegar a resultado
    router.push('/resultado');
  };

  return <QuizFlow role={role} onComplete={handleQuizComplete} />;
}
