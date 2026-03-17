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
export interface SiteSettings {
    socialLinks: Array<string>;
    logo?: ExternalBlob;
    otherSettings: string;
}
export type Time = bigint;
export interface Image {
    id: string;
    url: string;
    blob?: ExternalBlob;
    name: string;
    size: bigint;
    uploadedAt: Time;
    uploadedBy: Principal;
}
export interface ImageUpdate {
    id: string;
    replacingUser?: Image;
    newUrl?: string;
    newBlob?: ExternalBlob;
    newName?: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteImage(imageId: string): Promise<void>;
    getAllImages(): Promise<Array<Image>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getImage(imageId: string): Promise<Image>;
    getUpdateHistory(imageId: string): Promise<Array<ImageUpdate>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    replaceImage(update: ImageUpdate): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateSiteSettings(newSettings: SiteSettings): Promise<void>;
    uploadOriginalImage(image: Image): Promise<void>;
}
