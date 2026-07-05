import { Request, Response } from "express";
import axios from "axios";
import { DeleteImageParams } from "./../types/http/DeleteImageParams";
import { BadRequestError } from "../errors/BadRequestError";
import {
  deleteImage,
  getImageUrl,
  uploadImage,
} from "../service/upload.service";
import { isUploadFolder } from "../untils/path";
import { NotFoundError } from "../errors/NotFoundError";
import { asyncHandler } from "../middlewares/asyncHandler";

export const uploadImageController = asyncHandler(
  async (req: Request, res: Response) => {
    const file = req.file;
    const folderName = req.body.folder;

    if (!file) throw new NotFoundError("No image file provided");
    if (!isUploadFolder(folderName)) {
      throw new BadRequestError("Invalid folder");
    }

    const result = await uploadImage(
      {
        buffer: file.buffer,
        mimeType: file.mimetype,
        originalName: file.originalname,
        size: file.size,
      },
      folderName,
    );

    const targetServerUrl = "http://localhost:3000/media/create";

    try {
      await axios.post(
        targetServerUrl,
        {
          url: result.url, // giả sử result có url
          filename: result.filename,
          folder: folderName,
          type: "IMAGE", // hoặc "VIDEO" tùy vào loại file
        },
        {
          headers: { "Content-Type": "application/json" },
        },
      );
    } catch (error) {
      // Xử lý logic nếu server kia bị sập hoặc lỗi (có cho phép fail hay không?)
      console.error("Không thể sync sang server khác:", error);
    }

    return res.json(result);
  },
);

// Path : /images/:folder/:filename
export const deleteImageController = asyncHandler(
  async (req: Request<DeleteImageParams>, res: Response) => {
    const filename = req.params.filename;
    const folderName = req.params.folder;
    if (!isUploadFolder(folderName)) {
      throw new BadRequestError("Invalid folder");
    }

    await deleteImage(folderName, filename);

    return res.sendStatus(204);
  },
);

export const getImageController = asyncHandler(
  async (req: Request<DeleteImageParams>, res: Response) => {
    const filename = req.params.filename;
    const folderName = req.params.folder;
    if (!isUploadFolder(folderName)) {
      throw new BadRequestError("Invalid folder");
    }

    const result = await getImageUrl(folderName, filename);

    return res.json(result);
  },
);
