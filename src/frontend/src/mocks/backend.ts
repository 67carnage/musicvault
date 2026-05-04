import type { backendInterface, ExternalBlob, SongView } from "../backend";

const makeMockBlob = (url: string): ExternalBlob =>
  ({
    getBytes: async () => new Uint8Array(),
    getDirectURL: () => url,
    withUploadProgress: () => makeMockBlob(url),
  }) as unknown as ExternalBlob;

const COVER_ART_URLS = [
  "https://picsum.photos/seed/song1/300/300",
  "https://picsum.photos/seed/song2/300/300",
  "https://picsum.photos/seed/song3/300/300",
  "https://picsum.photos/seed/song4/300/300",
  "https://picsum.photos/seed/song5/300/300",
];

const mockSongs: SongView[] = [
  {
    id: BigInt(1),
    name: "Midnight Drive",
    artist: "The Velvet Hours",
    album: "Neon Horizons",
    duration: "3:42",
    lyrics:
      "Driving through the city lights\nNeon signs and sleepless nights\nYou and me, we own this road\nHeadlights cut the dark unknown",
    coverArt: makeMockBlob(COVER_ART_URLS[0]),
  },
  {
    id: BigInt(2),
    name: "Golden Haze",
    artist: "Aurora West",
    album: "Sundown Sessions",
    duration: "4:15",
    lyrics:
      "Golden light across your face\nSummer winds, a warm embrace\nEvery moment fades to gold\nStories left yet to be told",
    coverArt: makeMockBlob(COVER_ART_URLS[1]),
  },
  {
    id: BigInt(3),
    name: "Static Waves",
    artist: "Echo Chamber",
    album: "Frequency",
    duration: "5:01",
    lyrics:
      "Static on the radio\nWhere the signal starts to go\nWaves that carry us away\nLost between the night and day",
    coverArt: makeMockBlob(COVER_ART_URLS[2]),
  },
  {
    id: BigInt(4),
    name: "Pale Blue Dot",
    artist: "Cosmos Dreams",
    album: "Infinite Canvas",
    duration: "6:23",
    lyrics:
      "Looking up at stars aligned\nAll the worlds we leave behind\nPale blue dot adrift in space\nEvery soul, a fleeting grace",
    coverArt: makeMockBlob(COVER_ART_URLS[3]),
  },
  {
    id: BigInt(5),
    name: "Ember Light",
    artist: "The Velvet Hours",
    album: "Neon Horizons",
    duration: "3:58",
    lyrics:
      "Ember light on winter nights\nWarm the cold with fading sights\nEvery spark that lights the dark\nLeaves a memory, leaves a mark",
    coverArt: makeMockBlob(COVER_ART_URLS[4]),
  },
];

export const mockBackend = {
  addSong: async (_args: Parameters<backendInterface['addSong']>[0]) => BigInt(Date.now()),
  deleteSong: async (_id: Parameters<backendInterface['deleteSong']>[0]) => true as const,
  editSong: async (_args: Parameters<backendInterface['editSong']>[0]) => true as const,
  getPlayerBackground: async () => makeMockBlob("https://picsum.photos/seed/bg/1920/1080"),
  getSong: async (id: Parameters<backendInterface['getSong']>[0]) => mockSongs.find((s) => s.id === id) ?? null,
  listSongs: async () => mockSongs,
  setCoverArt: async (_id: Parameters<backendInterface['setCoverArt']>[0], _coverArt: ExternalBlob) => true as const,
  setLyrics: async (_id: Parameters<backendInterface['setLyrics']>[0], _lyrics: string) => true as const,
  setPlayerBackground: async (_background: ExternalBlob): Promise<void> => undefined,
} as unknown as backendInterface;
