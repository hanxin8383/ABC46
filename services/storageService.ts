import { Word, StudyRecord } from '../types';
import { SEED_WORDS } from '../constants';

const KEY_WORDS = 'zenvocab_words';
const KEY_RECORDS = 'zenvocab_records';

// Initialize DB if empty
const initializeStorage = () => {
  const existingWordsStr = localStorage.getItem(KEY_WORDS);
  
  if (existingWordsStr) {
    try {
      const existingWords: Word[] = JSON.parse(existingWordsStr);
      
      // 1. Schema Migration Check:
      if (existingWords.length > 0 && !(existingWords[0] as any).englishExamples) {
        console.log("Migrating database to new schema...");
        localStorage.setItem(KEY_WORDS, JSON.stringify(SEED_WORDS));
        return;
      }

      // 2. Content Update Check (Seed Injection)
      const existingIds = new Set(existingWords.map(w => w.id));
      const newWords = SEED_WORDS.filter(w => !existingIds.has(w.id));

      if (newWords.length > 0) {
        const mergedWords = [...existingWords, ...newWords];
        localStorage.setItem(KEY_WORDS, JSON.stringify(mergedWords));
      }

    } catch (e) {
      console.error("Storage corrupt, resetting.", e);
      localStorage.setItem(KEY_WORDS, JSON.stringify(SEED_WORDS));
    }
  } else {
    localStorage.setItem(KEY_WORDS, JSON.stringify(SEED_WORDS));
  }

  const existingRecords = localStorage.getItem(KEY_RECORDS);
  if (!existingRecords) {
    localStorage.setItem(KEY_RECORDS, JSON.stringify([]));
  }
};

// Helper: Fisher-Yates Shuffle
function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

// --- NEW HELPER METHODS FOR AI INTEGRATION ---

// Get a list of all known words to prevent duplicates
export const getKnownWordStrings = (): string[] => {
  initializeStorage();
  const allWords: Word[] = JSON.parse(localStorage.getItem(KEY_WORDS) || '[]');
  return allWords.map(w => w.englishWord);
};

// Append AI generated words to storage
export const appendNewWords = (generatedWords: Omit<Word, 'id' | 'isLearned'>[]): Word[] => {
  const allWords: Word[] = JSON.parse(localStorage.getItem(KEY_WORDS) || '[]');
  
  // Find max ID to auto-increment
  const maxId = allWords.reduce((max, w) => (w.id > max ? w.id : max), 0);
  
  const newEntries: Word[] = generatedWords.map((gw, index) => ({
    ...gw,
    id: maxId + index + 1,
    isLearned: false
  }));

  const updatedList = [...allWords, ...newEntries];
  localStorage.setItem(KEY_WORDS, JSON.stringify(updatedList));
  
  return newEntries;
};

// ---------------------------------------------

export const getDailyWords = (): Word[] => {
  initializeStorage();
  const allWords: Word[] = JSON.parse(localStorage.getItem(KEY_WORDS) || '[]');
  
  // Filter unlearned
  const unlearned = allWords.filter(w => !w.isLearned);
  
  // Shuffle randomly using Fisher-Yates
  const shuffled = shuffleArray(unlearned);
  
  // Return top 10 (or less if not enough)
  return shuffled.slice(0, 10);
};

export const saveSession = (passedWordIds: number[], score: number) => {
  const allWords: Word[] = JSON.parse(localStorage.getItem(KEY_WORDS) || '[]');
  
  const updatedWords = allWords.map(w => {
    if (passedWordIds.includes(w.id)) {
      return { ...w, isLearned: true };
    }
    return w;
  });
  
  localStorage.setItem(KEY_WORDS, JSON.stringify(updatedWords));
  
  const newRecord: StudyRecord = {
    id: Date.now().toString(),
    date: Date.now(),
    score: score,
    isPassed: score >= 60
  };
  
  const records: StudyRecord[] = JSON.parse(localStorage.getItem(KEY_RECORDS) || '[]');
  records.push(newRecord);
  localStorage.setItem(KEY_RECORDS, JSON.stringify(records));
};

export const getHistory = (): StudyRecord[] => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(KEY_RECORDS) || '[]');
};

export const resetProgress = () => {
  localStorage.clear();
  initializeStorage();
};

export const getLibraryStats = () => {
  initializeStorage();
  const allWords: Word[] = JSON.parse(localStorage.getItem(KEY_WORDS) || '[]');
  
  const total = allWords.length;
  const learned = allWords.filter(w => w.isLearned).length;
  
  return {
    total,
    learned,
    remaining: total - learned
  };
};
