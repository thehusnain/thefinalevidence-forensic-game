import * as SQLite from 'expo-sqlite';

const DB_NAME = 'TheFinalEvidence_v3.db';

// Promise-based singleton — only ONE openDatabaseAsync call ever made.
// All functions share the same connection, preventing NullPointerException
// from concurrent open calls.
let _dbPromise = null;
const getDB = () => {
  if (!_dbPromise) {
    _dbPromise = SQLite.openDatabaseAsync(DB_NAME);
  }
  return _dbPromise;
};

export const initDB = async () => {
  try {
    const db = await getDB();
    await db.execAsync(`CREATE TABLE IF NOT EXISTS progress (key TEXT PRIMARY KEY, value TEXT)`);
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS cases (
        id INTEGER PRIMARY KEY,
        title TEXT, city TEXT, difficulty TEXT,
        unlocked INTEGER DEFAULT 0, stars INTEGER DEFAULT 0,
        hints_used INTEGER DEFAULT 0, time_taken INTEGER DEFAULT 0
      )
    `);
    const count = await db.getFirstAsync('SELECT COUNT(*) as c FROM cases');
    if (!count || count.c === 0) {
      const seed = [
        [0,  'Tutorial: The First Clue', 'Academyville', 'EASY',   1],
        [1,  'The Phishing Trap',         'Karachi',      'EASY',   1],
        [2,  'The Ransom Note',           'London',       'EASY',   1],
        [3,  'The Trusted Stranger',      'Dubai',        'MEDIUM', 0],
        [4,  'The Dark Web Leak',         'Berlin',       'MEDIUM', 0],
        [5,  'The Hidden Miner',          'Singapore',    'MEDIUM', 0],
        [6,  'The Fake Face',             'Istanbul',     'HARD',   0],
        [7,  'The Silent Breach',         'Tokyo',        'HARD',   0],
        [8,  'The Number Steal',          'Cairo',        'HARD',   0],
        [9,  'The Double Agent',          'Paris',        'HARD',   0],
        [10, 'The Poisoned Update',       'New York',     'ULTRA',  0],
        [11, 'The Evil Signal',           'Mumbai',       'ULTRA',  0],
        [12, 'The Voice Clone',           'Sydney',       'ULTRA',  0],
      ];
      for (const [id, title, city, diff, unlocked] of seed) {
        await db.runAsync(
          'INSERT OR IGNORE INTO cases (id, title, city, difficulty, unlocked) VALUES (?,?,?,?,?)',
          [id, title, city, diff, unlocked]
        );
      }
    }
  } catch (e) {
    console.error('initDB error:', e);
    // Reset singleton so next app reload tries again
    _dbPromise = null;
  }
};

export const savePlayerName = async (name) => {
  try {
    const db = await getDB();
    await db.runAsync('INSERT OR REPLACE INTO progress (key,value) VALUES (?,?)', ['playerName', name]);
  } catch (e) { console.warn('savePlayerName:', e); }
};

export const getPlayerName = async () => {
  try {
    const db = await getDB();
    const row = await db.getFirstAsync('SELECT value FROM progress WHERE key=?', ['playerName']);
    return row ? row.value : null;
  } catch (e) { return null; }
};

export const getCases = async () => {
  try {
    const db = await getDB();
    return await db.getAllAsync('SELECT * FROM cases WHERE id > 0 ORDER BY id ASC');
  } catch (e) { console.error('getCases error:', e); return []; }
};

export const unlockNextLevel = async (currentId) => {
  try {
    const db = await getDB();
    await db.runAsync('UPDATE cases SET unlocked=1 WHERE id=?', [currentId + 1]);
  } catch (e) { console.warn('unlockNextLevel:', e); }
};

export const saveCaseResult = async (id, stars, hints = 0, time = 0) => {
  try {
    const db = await getDB();
    const existing = await db.getFirstAsync('SELECT stars FROM cases WHERE id=?', [id]);
    if (existing && stars > existing.stars) {
      await db.runAsync(
        'UPDATE cases SET stars=?,hints_used=?,time_taken=? WHERE id=?',
        [stars, hints, time, id]
      );
    }
    if (id < 12) await db.runAsync('UPDATE cases SET unlocked=1 WHERE id=?', [id + 1]);
  } catch (e) { console.warn('saveCaseResult:', e); }
};

// Compat shims for legacy screens
export const getCaseData  = async () => ({ clues: [], suspects: [] });
export const getLevels    = async () => getCases();
export const updateCaseProgress = async (id, stars, hints = 0, time = 0) =>
  saveCaseResult(id, stars, hints, time);
