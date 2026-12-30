export type Playlist = {
  /** Used in data/chapters.ts and as the section's anchor: /creators/<creator>#<id> */
  id: string;
  /** Must match an id in data/creators.ts. */
  creator: string;
  name: string;
  /** One line under the name. */
  description: string;
  /** The part after `list=` in the YouTube playlist address. */
  youtubeId: string;
};

/**
 * Chapters from one YouTube playlist are shown together, under the playlist's
 * name, on the home page and the creator's page.
 */
export const playlists: Playlist[] = [
  {
    id: "distributed-databases",
    creator: "shubh-patel",
    name: "Distributed Databases for Engineers – Complete Course",
    description:
      "From disk pages and indexes to transactions, sharding and replication",
    youtubeId: "PLYPO3T7Sl63s0v4u6rf9MVfhBxWeOn7l-",
  },
];

export function getPlaylist(id: string): Playlist {
  const playlist = playlists.find((item) => item.id === id);
  if (!playlist) throw new Error(`Unknown playlist "${id}" in data/chapters.ts`);
  return playlist;
}

export function playlistUrl(playlist: Playlist) {
  return `https://www.youtube.com/playlist?list=${playlist.youtubeId}`;
}
