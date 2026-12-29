import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react';
import { GeologicalPeriod } from '../types';

export interface FieldBookmarkItem {
  id: string;
  dinosaurId: string;
  commonName: string;
  scientificName: string;
  period: GeologicalPeriod;
  note: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface QuizRecordItem {
  id: string;
  category: string;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  rankTitle: string;
  timeSpentSeconds: number;
  createdAtMs: number;
}

export interface SavedMapPlaceItem {
  id: string;
  title: string;
  uri: string;
  dinosaurId: string;
  dinosaurName: string;
  snippet: string;
  createdAtMs: number;
}

interface NotebookContextValue {
  bookmarks: FieldBookmarkItem[];
  quizRecords: QuizRecordItem[];
  savedPlaces: SavedMapPlaceItem[];
  isBookmarked: (dinosaurId: string) => boolean;
  getBookmark: (dinosaurId: string) => FieldBookmarkItem | undefined;
  saveBookmark: (params: {
    dinosaurId: string;
    commonName: string;
    scientificName: string;
    period: GeologicalPeriod;
    note?: string;
  }) => void;
  removeBookmark: (dinosaurId: string) => void;
  recordQuizResult: (params: {
    category: string;
    correctCount: number;
    totalQuestions: number;
    percentage: number;
    rankTitle: string;
    timeSpentSeconds: number;
  }) => void;
  saveMapPlace: (params: {
    title: string;
    uri: string;
    dinosaurId: string;
    dinosaurName: string;
    snippet?: string;
  }) => void;
  removeSavedPlace: (placeId: string) => void;
}

const BOOKMARKS_KEY = 'prehistoric_earth_atlas_bookmarks_v1';
const QUIZ_RECORDS_KEY = 'prehistoric_earth_atlas_quiz_records_v1';
const SAVED_PLACES_KEY = 'prehistoric_earth_atlas_saved_places_v1';

function readStorageArray<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeStorageArray<T>(key: string, items: T[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private browsing write failures
  }
}

const NotebookContext = createContext<NotebookContextValue>({
  bookmarks: [],
  quizRecords: [],
  savedPlaces: [],
  isBookmarked: () => false,
  getBookmark: () => undefined,
  saveBookmark: () => {},
  removeBookmark: () => {},
  recordQuizResult: () => {},
  saveMapPlace: () => {},
  removeSavedPlace: () => {},
});

export const NotebookProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [bookmarks, setBookmarks] = useState<FieldBookmarkItem[]>(() =>
    readStorageArray<FieldBookmarkItem>(BOOKMARKS_KEY)
  );
  const [quizRecords, setQuizRecords] = useState<QuizRecordItem[]>(() =>
    readStorageArray<QuizRecordItem>(QUIZ_RECORDS_KEY)
  );
  const [savedPlaces, setSavedPlaces] = useState<SavedMapPlaceItem[]>(() =>
    readStorageArray<SavedMapPlaceItem>(SAVED_PLACES_KEY)
  );

  useEffect(() => {
    writeStorageArray(BOOKMARKS_KEY, bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    writeStorageArray(QUIZ_RECORDS_KEY, quizRecords);
  }, [quizRecords]);

  useEffect(() => {
    writeStorageArray(SAVED_PLACES_KEY, savedPlaces);
  }, [savedPlaces]);

  const isBookmarked = useCallback(
    (dinosaurId: string) => bookmarks.some((b) => b.dinosaurId === dinosaurId),
    [bookmarks]
  );

  const getBookmark = useCallback(
    (dinosaurId: string) => bookmarks.find((b) => b.dinosaurId === dinosaurId),
    [bookmarks]
  );

  const saveBookmark = useCallback(
    (params: {
      dinosaurId: string;
      commonName: string;
      scientificName: string;
      period: GeologicalPeriod;
      note?: string;
    }) => {
      const now = Date.now();
      const docId = params.dinosaurId.trim().slice(0, 80);
      if (!docId) return;

      const cleanCommon = params.commonName.trim().slice(0, 100) || 'Specimen';
      const cleanScientific = params.scientificName.trim().slice(0, 120) || cleanCommon;
      const cleanPeriod: GeologicalPeriod =
        params.period === 'Triassic' ||
        params.period === 'Jurassic' ||
        params.period === 'Cretaceous'
          ? params.period
          : 'Cretaceous';

      setBookmarks((prev) => {
        const existing = prev.find((b) => b.dinosaurId === docId);
        const cleanNote = (params.note ?? existing?.note ?? '').trim().slice(0, 600);
        const nextItem: FieldBookmarkItem = {
          id: docId,
          dinosaurId: docId,
          commonName: cleanCommon,
          scientificName: cleanScientific,
          period: cleanPeriod,
          note: cleanNote,
          createdAtMs: existing?.createdAtMs ?? now,
          updatedAtMs: now,
        };
        const rest = prev.filter((b) => b.dinosaurId !== docId);
        return [nextItem, ...rest];
      });
    },
    []
  );

  const removeBookmark = useCallback((dinosaurId: string) => {
    setBookmarks((prev) => prev.filter((b) => b.dinosaurId !== dinosaurId));
  }, []);

  const recordQuizResult = useCallback(
    (params: {
      category: string;
      correctCount: number;
      totalQuestions: number;
      percentage: number;
      rankTitle: string;
      timeSpentSeconds: number;
    }) => {
      const now = Date.now();
      const totalQuestions = Math.max(1, Math.min(100, Math.round(params.totalQuestions)));
      const correctCount = Math.max(0, Math.min(totalQuestions, Math.round(params.correctCount)));
      const percentage = Math.max(0, Math.min(100, Math.round(params.percentage)));
      const timeSpentSeconds = Math.max(0, Math.min(86400, Math.round(params.timeSpentSeconds)));
      const id = `quiz-${now}-${Math.random().toString(36).slice(2, 8)}`;

      const nextRecord: QuizRecordItem = {
        id,
        category: (params.category || 'all').trim().slice(0, 50) || 'all',
        correctCount,
        totalQuestions,
        percentage,
        rankTitle: (params.rankTitle || 'Paleontologist').trim().slice(0, 100) || 'Paleontologist',
        timeSpentSeconds,
        createdAtMs: now,
      };
      setQuizRecords((prev) => [nextRecord, ...prev]);
    },
    []
  );

  const saveMapPlace = useCallback(
    (params: {
      title: string;
      uri: string;
      dinosaurId: string;
      dinosaurName: string;
      snippet?: string;
    }) => {
      const rawUri = params.uri.trim();
      const secureUri = rawUri.startsWith('http://')
        ? rawUri.replace(/^http:\/\//i, 'https://')
        : rawUri;
      if (!secureUri.startsWith('https://')) return;

      const hash = Array.from(secureUri)
        .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0, 7)
        .toString(36);
      const placeId = `place-${hash}`;

      const nextPlace: SavedMapPlaceItem = {
        id: placeId,
        title: params.title.trim().slice(0, 160) || 'Google Maps Site',
        uri: secureUri.slice(0, 500),
        dinosaurId: params.dinosaurId.trim().slice(0, 80),
        dinosaurName: params.dinosaurName.trim().slice(0, 100) || 'Dinosaur Site',
        snippet: (params.snippet || '').trim().slice(0, 400),
        createdAtMs: Date.now(),
      };

      setSavedPlaces((prev) => {
        const rest = prev.filter((p) => p.id !== placeId && p.uri !== nextPlace.uri);
        return [nextPlace, ...rest];
      });
    },
    []
  );

  const removeSavedPlace = useCallback((placeId: string) => {
    setSavedPlaces((prev) => prev.filter((p) => p.id !== placeId));
  }, []);

  return (
    <NotebookContext.Provider
      value={{
        bookmarks,
        quizRecords,
        savedPlaces,
        isBookmarked,
        getBookmark,
        saveBookmark,
        removeBookmark,
        recordQuizResult,
        saveMapPlace,
        removeSavedPlace,
      }}
    >
      {children}
    </NotebookContext.Provider>
  );
};

export const useNotebook = () => useContext(NotebookContext);
