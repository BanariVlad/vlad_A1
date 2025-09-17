import { Audiobook, FeaturedCollection, Playlist } from "../models/types";

export const tabCategories: string[] = [
  "All",
  "Music",
  "Podcasts",
  "Audiobooks",
  "News",
  "Sports",
  "Weather",
  "Finance",
  "Entertainment",
  "Science",
  "Technology",
  "Health",
];

export const playlistPlaceholderIconUrl =
  "https://cdn-icons-png.flaticon.com/512/727/727245.png";

export const audiobookPlaceholderIconUrl =
  "https://cdn-icons-png.flaticon.com/512/29/29302.png";

export const featuredCollections: FeaturedCollection[] = [
  {
    id: 1,
    title: "Hot Hits Canada",
  },
  {
    id: 2,
    title: "Pop Favourites",
  },
  {
    id: 3,
    title: "Hip-Hop Central",
  },
  {
    id: 4,
    title: "80s Hard Rock",
  },
  {
    id: 5,
    title: "All About Country",
  },
  {
    id: 6,
    title: "Upbeat mix",
  },
  {
    id: 7,
    title: "Daily Wellness",
  },
  {
    id: 8,
    title: "Release Radar",
  },
];

export const recentPlaylists: Playlist[] = [
  {
    id: 1,
    title: "Pop mix",
    author: "User 1",
    imageUrl: "https://picsum.photos/seed/playlist-1/600/600",
  },
  {
    id: 2,
    title: "Hot Hits",
    author: "User 1",
    imageUrl: "https://picsum.photos/seed/playlist-2/600/600",
  },
  {
    id: 3,
    title: "Upbeat Mix",
    author: "User 1",
    imageUrl: "https://picsum.photos/seed/playlist-3/600/600",
  },
  {
    id: 4,
    title: "Daily Wellness",
    author: "User 1",
    imageUrl: "https://picsum.photos/seed/playlist-4/600/600",
  },
  {
    id: 5,
    title: "Hip-Hop Central",
    author: "User 1",
    imageUrl: "https://picsum.photos/seed/playlist-5/600/600",
  },
  {
    id: 6,
    title: "80s Hard Rock",
    author: "User 1",
    imageUrl: "https://picsum.photos/seed/playlist-6/600/600",
  },
];

export const forYouAudiobooks: Audiobook[] = [
  {
    id: 1,
    title: "Atomic Habits",
    coverUrl: "https://picsum.photos/seed/audiobook-1/800/450",
  },
  {
    id: 2,
    title: "Sapiens",
    coverUrl: "https://picsum.photos/seed/audiobook-2/800/450",
  },
  {
    id: 3,
    title: "Project Hail Mary",
    coverUrl: "https://picsum.photos/seed/audiobook-3/800/450",
  },
  {
    id: 4,
    title: "The Pragmatic Programmer",
    coverUrl: "https://picsum.photos/seed/audiobook-4/800/450",
  },
];
