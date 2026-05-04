import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface SongView {
    id: SongId;
    duration?: string;
    album: string;
    lyrics: string;
    name: string;
    artist: string;
    coverArt?: ExternalBlob;
}
export interface AddSongArgs {
    duration?: string;
    album: string;
    name: string;
    artist: string;
}
export type SongId = bigint;
export interface EditSongArgs {
    id: SongId;
    duration?: string;
    album: string;
    name: string;
    artist: string;
}
export interface backendInterface {
    addSong(args: AddSongArgs): Promise<SongId>;
    deleteSong(id: SongId): Promise<boolean>;
    editSong(args: EditSongArgs): Promise<boolean>;
    getPlayerBackground(): Promise<ExternalBlob | null>;
    getSong(id: SongId): Promise<SongView | null>;
    listSongs(): Promise<Array<SongView>>;
    setCoverArt(id: SongId, coverArt: ExternalBlob): Promise<boolean>;
    setLyrics(id: SongId, lyrics: string): Promise<boolean>;
    setPlayerBackground(background: ExternalBlob): Promise<void>;
}
