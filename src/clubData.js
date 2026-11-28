const storageKey = 'client4-capacity-v1';

function demoClubs() {
  return {
    clubs: [
      {id: 'Arcane', name: 'Club Arcane', city: 'Rochester', genre: 'Pop', yellow: 70, max: 100},
      {id: 'Underground', name: 'Club Underground', city: 'Shanghai', genre: 'Metal', yellow: 30, max: 50},
      {id: 'Soda', name: 'Club Soda', city: 'New York', genre: 'Rock', yellow: 12, max: 20},
      {id: 'Studio', name: 'Studio 52', city: 'London', genre: 'Piano', yellow: 32, max: 52}
    ],
    counts: {Arcane: 68, Underground: 30, Soda: 20, Studio: 12}
  };
}

function validData(data) {
  if (!data || !Array.isArray(data.clubs) || !data.counts ||
      typeof data.counts !== 'object' || Array.isArray(data.counts)) {
    return false;
  }

  const ids = new Set();
  for (let i = 0; i < data.clubs.length; i++) {
    const club = data.clubs[i];
    if (!club || typeof club.id !== 'string' || !club.id.trim() || ids.has(club.id) ||
        typeof club.name !== 'string' || !club.name.trim() ||
        typeof club.city !== 'string' || !club.city.trim() ||
        typeof club.genre !== 'string' || !club.genre.trim()) {
      return false;
    }
    const count = data.counts[club.id];
    if (!Number.isSafeInteger(club.max) || club.max < 1 ||
        !Number.isSafeInteger(club.yellow) || club.yellow < 0 || club.yellow > club.max ||
        !Object.hasOwn(data.counts, club.id) || !Number.isSafeInteger(count) ||
        count < 0 || count > club.max) {
      return false;
    }
    ids.add(club.id);
  }
  return ids.size === Object.keys(data.counts).length;
}

export function loadClubs() {
  let saved;
  try {
    saved = window.localStorage.getItem(storageKey);
  } catch {
    return {...demoClubs(), notice: 'Browser storage is unavailable. Changes will last for this session.'};
  }
  if (saved === null) {
    return {...demoClubs(), notice: ''};
  }
  try {
    const data = JSON.parse(saved);
    if (validData(data)) {
      return {clubs: data.clubs, counts: data.counts, notice: ''};
    }
  } catch {
    // Use the demo when a saved value cannot be read.
  }
  return {...demoClubs(), notice: 'Saved venue data could not be read. The demo venues are showing.'};
}

export function saveClubs(clubs, counts) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify({clubs: clubs, counts: counts}));
    return '';
  } catch {
    return 'Browser storage is unavailable. Changes will last for this session.';
  }
}
