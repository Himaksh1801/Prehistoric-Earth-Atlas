import React, { useState } from 'react';
import {
  X,
  Bookmark,
  Trophy,
  MapPin,
  ExternalLink,
  Trash2,
  Save,
  BookOpen,
} from 'lucide-react';
import { useNotebook } from '../context/NotebookContext';
import { DINOSAURS_DATA } from '../data/dinosaurs';
import { Dinosaur } from '../types';

interface FieldNotebookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDinosaur: (dino: Dinosaur) => void;
}

export const FieldNotebookModal: React.FC<FieldNotebookModalProps> = ({
  isOpen,
  onClose,
  onSelectDinosaur,
}) => {
  const {
    bookmarks,
    quizRecords,
    savedPlaces,
    saveBookmark,
    removeBookmark,
    removeSavedPlace,
  } = useNotebook();

  const [activeTab, setActiveTab] = useState<'bookmarks' | 'places' | 'quizzes'>('bookmarks');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState<string>('');

  if (!isOpen) return null;

  const handleOpenDino = (dinosaurId: string) => {
    const match = DINOSAURS_DATA.find((d) => d.id === dinosaurId);
    if (match) {
      onClose();
      onSelectDinosaur(match);
    }
  };

  return (
    <div
      id="field-notebook-modal"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] bg-[#121417] border border-amber-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#F2E7D5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#2A2A2E] flex items-center justify-between gap-3 bg-[#15181E]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-amber-500/15 border border-amber-500/50 flex items-center justify-center text-amber-400 flex-shrink-0">
              <Bookmark className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                Saved Locally on This Device
              </div>
              <h2 className="font-sans text-base font-bold text-white truncate">
                Field Notebook
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Field Notebook"
              className="p-2 rounded-lg bg-[#1A1D20] hover:bg-[#27272A] text-slate-300 hover:text-white border border-[#2A2A2E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-5 pt-3 pb-2 border-b border-[#2A2A2E] grid grid-cols-3 gap-2 bg-[#141418]">
          <button
            type="button"
            onClick={() => setActiveTab('bookmarks')}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'bookmarks'
                ? 'bg-[#F59E0B] text-zinc-950'
                : 'bg-[#1A1D20] text-slate-300 hover:text-white'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Species ({bookmarks.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('places')}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'places'
                ? 'bg-[#F59E0B] text-zinc-950'
                : 'bg-[#1A1D20] text-slate-300 hover:text-white'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Museums ({savedPlaces.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('quizzes')}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'quizzes'
                ? 'bg-[#F59E0B] text-zinc-950'
                : 'bg-[#1A1D20] text-slate-300 hover:text-white'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Quizzes ({quizRecords.length})</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {activeTab === 'bookmarks' && (
            <>
              {bookmarks.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#A19B8F]">
                  No bookmarked species yet. Open any dinosaur dossier or atlas pin to save species notes.
                </div>
              ) : (
                bookmarks.map((item) => {
                  const isEditing = editingId === item.dinosaurId;
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-[#1A1D20] border border-[#2A2A2E] space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                            {item.period}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleOpenDino(item.dinosaurId)}
                            className="font-sans text-base font-bold text-white hover:text-amber-300 text-left cursor-pointer"
                          >
                            {item.commonName}
                          </button>
                          <div className="font-sans text-xs italic text-[#A19B8F]">
                            {item.scientificName}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenDino(item.dinosaurId)}
                            className="px-2.5 py-1 rounded-lg bg-[#121417] hover:bg-[#F59E0B] text-slate-200 hover:text-zinc-950 border border-white/10 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>Open</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void removeBookmark(item.dinosaurId)}
                            aria-label={`Remove ${item.commonName} bookmark`}
                            className="p-1.5 rounded-lg bg-[#121417] hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-white/10 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {isEditing ? (
                        <div className="space-y-2">
                          <textarea
                            value={noteDraft}
                            maxLength={600}
                            rows={3}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            placeholder="Write paleontological observations or study notes..."
                            className="w-full bg-[#121417] border border-amber-500/50 rounded-lg p-2.5 text-xs text-white outline-none"
                          />
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="px-2.5 py-1 rounded text-xs text-slate-300 hover:text-white cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                await saveBookmark({
                                  dinosaurId: item.dinosaurId,
                                  commonName: item.commonName,
                                  scientificName: item.scientificName,
                                  period: item.period,
                                  note: noteDraft,
                                });
                                setEditingId(null);
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#F59E0B] text-zinc-950 text-xs font-bold cursor-pointer"
                            >
                              <Save className="w-3 h-3" />
                              <span>Save Note</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start justify-between gap-2 pt-1 border-t border-white/10">
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {item.note || 'No field notes recorded yet.'}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(item.dinosaurId);
                              setNoteDraft(item.note);
                            }}
                            className="text-[11px] font-semibold text-amber-400 hover:text-amber-300 flex-shrink-0 cursor-pointer"
                          >
                            Edit Note
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </>
          )}

          {activeTab === 'places' && (
            <>
              {savedPlaces.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#A19B8F]">
                  No saved Google Maps locations yet. Search real-world museums or dig sites on any species page or in the 3D Atlas and click Save.
                </div>
              ) : (
                savedPlaces.map((place) => (
                  <div
                    key={place.id}
                    className="p-4 rounded-xl bg-[#1A1D20] border border-[#2A2A2E] flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                        Related Taxon: {place.dinosaurName}
                      </div>
                      <a
                        href={place.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-white hover:text-amber-300 hover:underline inline-flex items-center gap-1.5"
                      >
                        <span className="truncate">{place.title}</span>
                        <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                      </a>
                      {place.snippet && (
                        <p className="text-xs text-slate-300 italic line-clamp-2">
                          “{place.snippet}”
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => void removeSavedPlace(place.id)}
                      aria-label={`Remove ${place.title}`}
                      className="p-1.5 rounded-lg bg-[#121417] hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-white/10 flex-shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </>
          )}

          {activeTab === 'quizzes' && (
            <>
              {quizRecords.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#A19B8F]">
                  No completed quizzes recorded yet. Complete any examination in the Quiz tab to log your rank.
                </div>
              ) : (
                quizRecords.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-4 rounded-xl bg-[#1A1D20] border border-[#2A2A2E] flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                        {rec.category} · {new Date(rec.createdAtMs).toLocaleDateString()}
                      </div>
                      <div className="text-sm font-bold text-white mt-0.5">{rec.rankTitle}</div>
                      <div className="text-xs text-slate-300 mt-0.5 font-mono">
                        {rec.correctCount}/{rec.totalQuestions} correct · {rec.timeSpentSeconds}s
                      </div>
                    </div>
                    <div className="text-2xl font-bold font-mono text-amber-400">
                      {rec.percentage}%
                    </div>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
