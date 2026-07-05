export const UploadFolders = {
  AVATAR: "avatars",
  POST: "posts",
  STORY: "stories",
} as const;

export type UploadFolder = (typeof UploadFolders)[keyof typeof UploadFolders];

export interface UploadedFile {
  filename: string;
  url: string;
}
