import { fileTypeFromBuffer, FileTypeResult } from "file-type";
import { UploadFile } from "../storage/UploadFile";
import { BadRequestError } from "../errors/BadRequestError";

export const fileValidator = async (
  file: UploadFile,
): Promise<FileTypeResult> => {
  // 1. Kiểm tra file hoặc buffer có tồn tại không
  if (!file || !file.buffer) {
    throw new BadRequestError("Invalid file");
  }

  // 2. Truyền trực tiếp file.buffer vào thư viện file-type
  const meta = await fileTypeFromBuffer(file.buffer);
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  // 3. Kiểm tra kết quả trả về
  if (!meta || !allowedTypes.includes(meta.mime)) {
    throw new BadRequestError("Invalid file");
  }

  return meta;
};
