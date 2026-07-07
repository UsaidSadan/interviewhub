import { companyRepository } from "../repositories/company.repository";
import { ApiError } from "../utils/ApiError";
import { Messages, HttpStatus } from "../constants";
import { ICompany } from "../models/company.model";
import { PaginationOptions, PaginatedResult } from "../interfaces";

export class CompanyService {
  /**
   * Generate a URL-friendly slug from a company name.
   */
  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  }

  /**
   * Create a new company.
   */
  async createCompany(data: {
    name: string;
    logo?: string;
    description: string;
    tags?: string[];
  }): Promise<ICompany> {
    const slug = this.generateSlug(data.name);

    const existing = await companyRepository.findBySlug(slug);
    if (existing) {
      throw new ApiError(HttpStatus.CONFLICT, "Company with this name already exists");
    }

    return companyRepository.create({ ...data, slug });
  }

  /**
   * Get company by slug.
   */
  async getCompanyBySlug(slug: string): Promise<ICompany> {
    const company = await companyRepository.findBySlug(slug);
    if (!company) {
      throw ApiError.notFound("Company not found");
    }
    return company;
  }

  /**
   * Update company.
   */
  async updateCompany(
    id: string,
    data: Partial<Pick<ICompany, "name" | "logo" | "description" | "tags">>
  ): Promise<ICompany> {
    let updateData = { ...data } as any;

    // If name is updated, update slug as well
    if (data.name) {
      updateData.slug = this.generateSlug(data.name);
      const existing = await companyRepository.findBySlug(updateData.slug);
      if (existing && existing._id.toString() !== id) {
        throw new ApiError(HttpStatus.CONFLICT, "Company with this name already exists");
      }
    }

    const company = await companyRepository.updateById(id, updateData);
    if (!company) {
      throw ApiError.notFound("Company not found");
    }
    return company;
  }

  /**
   * Delete company.
   */
  async deleteCompany(id: string): Promise<void> {
    const company = await companyRepository.findById(id);
    if (!company) {
      throw ApiError.notFound("Company not found");
    }
    await companyRepository.deleteById(id);
  }

  /**
   * List companies.
   */
  async listCompanies(
    options: PaginationOptions,
    search?: string
  ): Promise<PaginatedResult<ICompany>> {
    return companyRepository.list(options, search);
  }
}

export const companyService = new CompanyService();
