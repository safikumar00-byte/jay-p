import { getHomeContent, type PlaylistTrackItem } from "@/lib/content";

export type PlaylistTrack = PlaylistTrackItem;

export const PLAYLIST_TRACKS: PlaylistTrack[] = getHomeContent().playlist.tracks;
