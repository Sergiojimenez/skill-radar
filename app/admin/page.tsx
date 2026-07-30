'use client';

import { useState, useEffect, useContext } from 'react';
import Link from 'next/link';
import { SkillsFramework, Question } from '@/lib/types';
import { AppContext } from '@/lib/context';
import { t } from '@/lib/i18n';
import frameworkES from '@/public/skills_framework.json';
import frameworkEN from '@/public/skills_framework_en.json';

interface EditingState {
  roleId: string | null;
  questionId: number | null;
  questionText: string;
  options: Array<{ label: string }>;
}

const LEVEL_KEYS = ['level.aprendizaje', 'level.adopcion', 'level.maestria', 'level.legacy'];

export default function AdminPage() {
  const context = useContext(AppContext);
  const lang = context?.lang || 'es';

  const framework = (lang === 'en' ? frameworkEN : frameworkES) as unknown as SkillsFramework;
  const [roleId, setRoleId] = useState<string>('');
  const [editingState, setEditingState] = useState<EditingState>({
    roleId: null,
    questionId: null,
    questionText: '',
    options: [],
  });
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isModified, setIsModified] = useState(false);

  const roleIds = Object.keys(framework.roles);

  // Load questions from localStorage or framework
  useEffect(() => {
    if (!roleId) return;

    const storageKey = `questions_${roleId}_${lang}`;
    const stored = localStorage.getItem(storageKey);
    const qs = stored ? JSON.parse(stored) : framework.roles[roleId].questions;
    setQuestions(qs);
    setIsModified(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleId, lang]);

  const saveQuestions = () => {
    if (!roleId) return;
    const storageKey = `questions_${roleId}_${lang}`;
    localStorage.setItem(storageKey, JSON.stringify(questions));
    setIsModified(false);
  };

  const resetToDefault = () => {
    if (!roleId || !confirm(t('admin.confirm-reset', lang))) return;
    const storageKey = `questions_${roleId}_${lang}`;
    localStorage.removeItem(storageKey);
    setQuestions(framework.roles[roleId].questions);
    setIsModified(false);
  };

  const startEdit = (q: Question) => {
    setEditingState({
      roleId,
      questionId: q.id,
      questionText: q.question,
      options: q.options.map(o => ({ label: o.label })),
    });
  };

  const updateQuestion = () => {
    const idx = questions.findIndex(q => q.id === editingState.questionId);
    if (idx === -1) return;

    const updated = [...questions];
    updated[idx] = {
      ...updated[idx],
      question: editingState.questionText,
      options: editingState.options.map((opt, i) => ({
        ...updated[idx].options[i],
        label: opt.label,
      })),
    };
    setQuestions(updated);
    setIsModified(true);
    setEditingState({ roleId: null, questionId: null, questionText: '', options: [] });
  };

  const deleteQuestion = (questionId: number) => {
    if (!confirm(t('admin.confirm-delete', lang))) return;
    setQuestions(questions.filter(q => q.id !== questionId));
    setIsModified(true);
  };

  const cancelEdit = () => {
    setEditingState({ roleId: null, questionId: null, questionText: '', options: [] });
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] p-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');
      `}</style>

      <div className="max-w-5xl mx-auto pt-10">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-sm text-[var(--accent)] font-semibold hover:opacity-80">
            {t('admin.back', lang)}
          </Link>
        </div>

        <h1 style={{ fontFamily: "'Crimson Text', serif" }} className="text-4xl font-bold text-[var(--text)] mb-2">
          {t('admin.title', lang)}
        </h1>
        <p className="text-[var(--text-secondary)] mb-8">{t('admin.subtitle', lang)}</p>

        {/* Role Selector */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-[var(--text)] mb-2">{t('admin.select-role', lang)}</label>
          <select
            value={roleId}
            onChange={(e) => setRoleId(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
          >
            <option value="">{t('admin.placeholder', lang)}</option>
            {roleIds.map((rid) => (
              <option key={rid} value={rid}>
                {framework.roles[rid].name}
              </option>
            ))}
          </select>
        </div>

        {roleId && (
          <>
            {/* Action Buttons */}
            <div className="flex gap-3 mb-8 flex-wrap">
              <button
                onClick={saveQuestions}
                disabled={!isModified}
                className="px-6 py-2.5 rounded-lg bg-[var(--accent)] text-white font-semibold text-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {t('admin.save', lang)}
              </button>
              <button
                onClick={resetToDefault}
                className="px-6 py-2.5 rounded-lg bg-[var(--bg-alt)] border border-[var(--border)] text-[var(--text)] font-semibold text-sm hover:border-[var(--accent)] transition-colors"
              >
                {t('admin.reset', lang)}
              </button>
              <span className="flex items-center text-sm text-[var(--text-secondary)]">
                {questions.length} {t('admin.questions', lang)} {isModified && t('admin.modified', lang)}
              </span>
            </div>

            {/* Questions List */}
            <div className="space-y-3 pb-12">
              {questions.map((q, idx) => (
                <div
                  key={q.id}
                  className="p-4 rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] hover:border-[var(--accent)] transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <span className="text-xs font-bold text-[var(--accent)] uppercase mb-1 block">
                        P{idx + 1} • {q.block_id}
                      </span>
                      <p className="text-sm text-[var(--text)] line-clamp-2">{q.question}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0 ml-4">
                      <button
                        onClick={() => startEdit(q)}
                        className="px-3 py-1.5 text-xs font-semibold bg-[#00A8E820] text-[var(--accent)] rounded hover:bg-[#00A8E840] transition-colors"
                      >
                        {t('admin.edit', lang)}
                      </button>
                      <button
                        onClick={() => deleteQuestion(q.id)}
                        className="px-3 py-1.5 text-xs font-semibold bg-red-500/10 text-red-500 rounded hover:bg-red-500/20 transition-colors"
                      >
                        {t('admin.delete', lang)}
                      </button>
                    </div>
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] space-y-1">
                    {q.options.map((opt, i) => (
                      <div key={i} className="ml-4">
                        {i + 1}. {opt.label.substring(0, 60)}...
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Edit Modal */}
            {editingState.questionId && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-[var(--bg)] border border-[var(--border)] rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
                  <h2 style={{ fontFamily: "'Crimson Text', serif" }} className="text-2xl font-bold text-[var(--text)] mb-4">
                    {t('admin.modal-title', lang)}
                  </h2>

                  <div className="space-y-4">
                    {/* Question Text */}
                    <div>
                      <label className="block text-sm font-semibold text-[var(--text)] mb-2">{t('admin.question-text', lang)}</label>
                      <textarea
                        value={editingState.questionText}
                        onChange={(e) =>
                          setEditingState({ ...editingState, questionText: e.target.value })
                        }
                        rows={3}
                        className="w-full px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                      />
                    </div>

                    {/* Options */}
                    <div>
                      <label className="block text-sm font-semibold text-[var(--text)] mb-2">{t('admin.options', lang)}</label>
                      <div className="space-y-3">
                        {editingState.options.map((opt, i) => (
                          <div key={i}>
                            <label className="text-xs text-[var(--text-secondary)] font-semibold block mb-1">
                              {t('admin.option', lang)} {i + 1} ({t('admin.level', lang)}: {t(LEVEL_KEYS[i], lang)})
                            </label>
                            <textarea
                              value={opt.label}
                              onChange={(e) => {
                                const newOpts = [...editingState.options];
                                newOpts[i] = { label: e.target.value };
                                setEditingState({ ...editingState, options: newOpts });
                              }}
                              rows={2}
                              className="w-full px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Modal Actions */}
                  <div className="flex gap-3 mt-6 pt-4 border-t border-[var(--border)]">
                    <button
                      onClick={updateQuestion}
                      className="flex-1 px-4 py-2.5 rounded-lg bg-[var(--accent)] text-white font-semibold text-sm hover:opacity-90 transition-colors"
                    >
                      {t('admin.save', lang)}
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="flex-1 px-4 py-2.5 rounded-lg bg-[var(--bg-alt)] border border-[var(--border)] text-[var(--text)] font-semibold text-sm hover:border-[var(--accent)] transition-colors"
                    >
                      {t('admin.cancel', lang)}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
