import { promises as fs } from "fs";
import * as path from "path";
import { StorageProvider } from "./StorageProvider";
import { UploadCommand } from "./UploadFile";
import { UploadedFile, UploadFolder } from "./UploadFolder";

export class LocalStorage implements StorageProvider {
  constructor(
    private readonly storagePath: string,
    private readonly baseUrl: string,
  ) {}

  private resolvePath = (fileName: string, folder?: UploadFolder) => {
    const filePath = folder
      ? path.join(this.storagePath, folder, fileName)
      : path.join(this.storagePath, fileName);

    const rootPath = path.resolve(this.storagePath);
    const resolvedFilePath = path.resolve(filePath);

    if (!resolvedFilePath.startsWith(rootPath)) {
      throw new Error("Invalid file path");
    }

    return resolvedFilePath;
  };

  async upload(command: UploadCommand): Promise<UploadedFile> {
    const filePath = this.resolvePath(command.fileName, command.folder);

    await fs.mkdir(path.dirname(filePath), {
      recursive: true,
    });

    await fs.writeFile(filePath, command.file.buffer);
    return {
      filename: command.fileName,
      url: this.getUrl(command.fileName, command.folder),
    };
  }

  async exists(filename: string, folder: UploadFolder): Promise<boolean> {
    const resolvedFilePath = this.resolvePath(filename, folder);

    try {
      await fs.access(resolvedFilePath);
      return true;
    } catch (error) {
      return false;
    }
  }

  async delete(filename: string, folder: UploadFolder): Promise<void> {
    const resolvedFilePath = this.resolvePath(filename, folder);

    await fs.unlink(resolvedFilePath);
  }

  getUrl(filename: string, folder: UploadFolder): string {
    return `${this.baseUrl}${folder ? `/${folder}` : ""}/${filename}`;
  }
}
