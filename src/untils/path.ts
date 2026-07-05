import { UploadFolder, UploadFolders } from "./../storage/UploadFolder";

export const isUploadFolder = (value: string): value is UploadFolder => {
  return (Object.values(UploadFolders) as string[]).includes(value);
};
