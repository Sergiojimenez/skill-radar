'use client';

import Link from 'next/link';

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Link href="/" className="text-purple-300 hover:text-purple-200 text-sm font-semibold">
            ← Volver al inicio
          </Link>
        </div>

        <div className="rounded-2xl bg-white/5 border border-white/10 p-8">
          <h1 className="text-3xl font-black text-white mb-2">Editor de Contenido</h1>
          <p className="text-gray-400 mb-8">Gestiona roles, bloques, skills y preguntas del framework.</p>

          <div className="space-y-6">
            <div className="p-6 rounded-lg bg-purple-500/10 border border-purple-500/30">
              <h2 className="text-lg font-bold text-white mb-2">Editor de Roles</h2>
              <p className="text-sm text-gray-300 mb-4">
                Agrega, edita o elimina roles de evaluación.
              </p>
              <button disabled className="px-4 py-2 rounded bg-gray-600 text-white text-sm opacity-50 cursor-not-allowed">
                Próximamente...
              </button>
            </div>

            <div className="p-6 rounded-lg bg-pink-500/10 border border-pink-500/30">
              <h2 className="text-lg font-bold text-white mb-2">Editor de Bloques y Skills</h2>
              <p className="text-sm text-gray-300 mb-4">
                Gestiona bloques de competencia y sus skills asociadas.
              </p>
              <button disabled className="px-4 py-2 rounded bg-gray-600 text-white text-sm opacity-50 cursor-not-allowed">
                Próximamente...
              </button>
            </div>

            <div className="p-6 rounded-lg bg-blue-500/10 border border-blue-500/30">
              <h2 className="text-lg font-bold text-white mb-2">Editor de Preguntas</h2>
              <p className="text-sm text-gray-300 mb-4">
                Edita las preguntas del cuestionario y sus opciones de respuesta.
              </p>
              <button disabled className="px-4 py-2 rounded bg-gray-600 text-white text-sm opacity-50 cursor-not-allowed">
                Próximamente...
              </button>
            </div>

            <div className="p-6 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
              <h2 className="text-lg font-bold text-white mb-2">Exportar JSON</h2>
              <p className="text-sm text-gray-300 mb-4">
                Descarga el JSON completo de la configuración para commitear al repo.
              </p>
              <button disabled className="px-4 py-2 rounded bg-gray-600 text-white text-sm opacity-50 cursor-not-allowed">
                Próximamente...
              </button>
            </div>
          </div>

          <div className="mt-8 p-4 rounded bg-white/5 border border-white/10">
            <p className="text-xs text-gray-400">
              El editor completo con CRUD estará disponible en una próxima versión.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
