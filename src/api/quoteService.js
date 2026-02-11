// Quote service that uses Vite env API URL when available, otherwise falls back to localStorage
const API_URL = import.meta.env.VITE_API_URL || null;
const STORAGE_KEY = 'quotes_app_quotes_v1';

const sampleQuotes = [
  { id: 1, text: "Be yourself; everyone else is already taken.", author: 'Oscar Wilde', category: 'sweet' },
  { id: 2, text: "I can resist everything except temptation.", author: 'Oscar Wilde', category: 'funny' },
  { id: 3, text: "We are all in the gutter, but some of us are looking at the stars.", author: 'Oscar Wilde', category: 'dark' }
];

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...sampleQuotes];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to read quotes from storage', e);
    return [...sampleQuotes];
  }
}

function writeStorage(quotes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
  } catch (e) {
    console.error('Failed to write quotes to storage', e);
  }
}

async function fetchJson(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export async function getAllQuotes() {
  if (API_URL) return fetchJson(API_URL);
  return new Promise((resolve) => setTimeout(() => resolve(readStorage()), 100));
}

export async function getQuotesByCategory(category) {
  if (API_URL) {
    const url = category === 'all' ? API_URL : `${API_URL}?category=${encodeURIComponent(category)}`;
    return fetchJson(url);
  }
  return new Promise((resolve) => setTimeout(() => resolve(readStorage().filter(q => q.category === category)), 100));
}

export async function addQuote(newQuote) {
  if (!newQuote || !newQuote.text) throw new Error('Invalid quote');
  if (API_URL) {
    return fetchJson(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newQuote),
    });
  }
  return new Promise((resolve) => {
    const quotes = readStorage();
    const id = quotes.length > 0 ? Math.max(...quotes.map(q => q.id)) + 1 : 1;
    const quote = { id, ...newQuote };
    quotes.push(quote);
    writeStorage(quotes);
    setTimeout(() => resolve(quote), 100);
  });
}
