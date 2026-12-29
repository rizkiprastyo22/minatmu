import { HobbyCategory, HobbyTrack } from '@core/models/hobby-track.model';

/**
 * Pure deterministic filter: menyaring daftar HobbyTrack berdasarkan kategori terpilih.
 * Kategori 'all' selalu mengembalikan seluruh daftar tanpa penyaringan.
 */
export function filterHobbyTracksByCategory(
  hobbyTracks: readonly HobbyTrack[],
  category: HobbyCategory
): HobbyTrack[] {
  if (category === 'all') {
    return [...hobbyTracks];
  }
  return hobbyTracks.filter((track) => track.category === category);
}

/**
 * Pure counter: menghitung jumlah HobbyTrack per kategori untuk badge counter chip filter.
 */
export function countHobbyTracksByCategory(
  hobbyTracks: readonly HobbyTrack[],
  category: HobbyCategory
): number {
  if (category === 'all') {
    return hobbyTracks.length;
  }
  return hobbyTracks.filter((track) => track.category === category).length;
}
