import { fileValidator } from "./../untils/file-validator";
import { UploadFolder } from "../storage/UploadFolder";
import { storage } from "../storage";
import { UploadFile } from "../storage/UploadFile";
import { v4 } from "uuid";
import { BadRequestError } from "../errors/BadRequestError";
import { isUploadFolder } from "../untils/path";
import { NotFoundError } from "../errors/NotFoundError";

export const uploadImage = async (file: UploadFile, folder: UploadFolder) => {
  const validateFile = await fileValidator(file);

  const fileName = `${v4()}.${validateFile.ext}`;

  const result = await storage.upload({
    file,
    folder,
    fileName,
  });

  return result;
};

export const deleteImage = async (folder: UploadFolder, filename: string) => {
  if (!isUploadFolder(folder)) {
    throw new BadRequestError("Invalid file folder path");
  }

  const exists = await storage.exists(filename, folder);

  if (!exists) {
    throw new NotFoundError("Image not found");
  }

  await storage.delete(filename, folder);

  return {
    message: "Image deleted successfully",
    success: true,
  };
};

export const getImageUrl = async (folder: UploadFolder, filename: string) => {
  if (!isUploadFolder(folder)) {
    throw new BadRequestError("Invalid file folder path");
  }

  const exists = await storage.exists(filename, folder);

  if (!exists) {
    throw new NotFoundError("Image not found");
  }

  const result = await storage.getUrl(filename, folder);

  return {
    success: true,
    data: result,
  };
};
