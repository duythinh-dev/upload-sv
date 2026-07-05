import { UploadFolder } from "./UploadFolder";

export interface UploadFile {
  buffer: Buffer;
  originalName: string;
  mimeType: string;
  size: number;
}

export interface UploadCommand {
  file: UploadFile;
  folder: UploadFolder;
  fileName: string;
}
