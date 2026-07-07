import { resumeRepository } from "../repositories/resume.repository";
import { uploadService } from "../services/upload.service";
import { IResume } from "../models/resume.model";
import { ApiError } from "../utils/ApiError";
import { HttpStatus } from "../constants";
import mongoose from "mongoose";

export class ResumeService {
  /**
   * Uploads a resume buffer to Cloudinary and tracks it in DB
   */
  async uploadResume(userId: string, file: Express.Multer.File): Promise<IResume> {
    if (!file) {
      throw new ApiError(HttpStatus.BAD_REQUEST, "No file provided");
    }

    // Validate size (e.g. 5MB max)
    if (file.size > 5 * 1024 * 1024) {
      throw new ApiError(HttpStatus.BAD_REQUEST, "File is too large. Max 5MB allowed.");
    }

    // Validate extension
    const allowedMimeTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new ApiError(HttpStatus.BAD_REQUEST, "Invalid file format. Only PDF and DOCX are allowed.");
    }

    // Upload to Cloudinary
    const { url, publicId } = await uploadService.uploadFile(file.buffer, "resumes", file.originalname);

    // Get latest version
    const latestVersion = await resumeRepository.getLatestVersionNumber(userId);

    // Create DB record
    return resumeRepository.create({
      user: new mongoose.Types.ObjectId(userId),
      originalName: file.originalname,
      fileUrl: url,
      publicId: publicId,
      version: latestVersion + 1,
    });
  }

  async listResumes(userId: string): Promise<IResume[]> {
    return resumeRepository.findByUser(userId);
  }

  async deleteResume(id: string, userId: string): Promise<void> {
    const resume = await resumeRepository.findByIdAndUser(id, userId);
    if (!resume) {
      throw ApiError.notFound("Resume not found");
    }

    // Delete from Cloudinary
    try {
      await uploadService.deleteFile(resume.publicId);
    } catch (error) {
      console.error("Cloudinary delete error:", error);
      // We still proceed to delete the DB record even if cloudinary fails, to prevent zombie records
    }

    await resumeRepository.deleteByIdAndUser(id, userId);
  }
}

export const resumeService = new ResumeService();
