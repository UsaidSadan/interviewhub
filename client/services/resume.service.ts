import api from "@/lib/axios";
import type { ApiSuccessResponse, Resume } from "@/types";

export const resumeService = {
  async listResumes() {
    const res = await api.get<ApiSuccessResponse<{ resumes: Resume[] }>>("/resumes");
    return res.data.data.resumes;
  },

  async uploadResume(file: File) {
    const formData = new FormData();
    formData.append("file", file);

    const res = await api.post<ApiSuccessResponse<{ resume: Resume }>>("/resumes", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data.data.resume;
  },

  async deleteResume(id: string) {
    await api.delete(`/resumes/${id}`);
  },
};
