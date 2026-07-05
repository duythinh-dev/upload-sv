import { storageConfig } from "../config";
import { LocalStorage } from "./LocalStorage";

export const storage = new LocalStorage(
  storageConfig.storagePath,
  storageConfig.baseUrl,
);
