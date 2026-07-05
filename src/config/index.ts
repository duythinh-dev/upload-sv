import { env } from "../config/env";

export const storageConfig = {
  storagePath: env.STORAGE_PATH,
  baseUrl: env.STORAGE_BASE_URL,
};
