import { Note, INote } from "../models/note.model";
import { FilterQuery, Types } from "mongoose";
import { PaginatedResult } from "../interfaces";

export interface NoteFilterOptions {
  userId: string;
  page?: number;
  limit?: number;
  search?: string;
  tags?: string; // comma-separated
  pinned?: boolean;
}

export class NoteRepository {
  async create(data: Partial<INote>): Promise<INote> {
    const note = new Note(data);
    return note.save();
  }

  async findByIdAndUser(id: string, userId: string): Promise<INote | null> {
    return Note.findOne({ _id: id, user: userId })
      .populate("relatedQuestion", "title slug difficulty")
      .populate("relatedCompany", "name slug logo")
      .exec();
  }

  async updateByIdAndUser(id: string, userId: string, updateData: Partial<INote>): Promise<INote | null> {
    return Note.findOneAndUpdate(
      { _id: id, user: userId },
      { $set: updateData },
      { new: true, runValidators: true }
    ).exec();
  }

  async deleteByIdAndUser(id: string, userId: string): Promise<INote | null> {
    return Note.findOneAndDelete({ _id: id, user: userId }).exec();
  }

  async list(options: NoteFilterOptions): Promise<PaginatedResult<INote>> {
    const { userId, page = 1, limit = 10, search, tags, pinned } = options;
    const query: FilterQuery<INote> = { user: new Types.ObjectId(userId) };

    if (search) {
      query.$text = { $search: search };
    }

    if (tags) {
      const tagArray = tags.split(",").map((t) => t.trim());
      query.tags = { $in: tagArray };
    }

    if (pinned !== undefined) {
      query.pinned = pinned;
    }

    // Determine sort
    let sort: any = { pinned: -1, updatedAt: -1 };
    if (search) {
      sort = { score: { $meta: "textScore" } };
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      Note.find(query)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .populate("relatedQuestion", "title slug")
        .populate("relatedCompany", "name logo")
        .exec(),
      Note.countDocuments(query).exec(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}

export const noteRepository = new NoteRepository();
