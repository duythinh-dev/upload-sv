import { UploadCommand } from "./UploadFile";
import { UploadedFile, UploadFolder } from "./UploadFolder";

export interface StorageProvider {
  upload(command: UploadCommand): Promise<UploadedFile>;

  delete(filename: string, folder: UploadFolder): Promise<void>;

  exists(filename: string, folder: UploadFolder): Promise<boolean>;

  getUrl(filename: string, folder?: UploadFolder): string;
}
