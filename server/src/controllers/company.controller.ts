import { Request, Response } from "express";
import { companyService } from "../services/company.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";

export class CompanyController {
  async create(req: Request, res: Response): Promise<void> {
    const company = await companyService.createCompany(req.body);
    res
      .status(HttpStatus.CREATED)
      .json(new ApiResponse(HttpStatus.CREATED, "Company created successfully", { company }));
  }

  async get(req: Request, res: Response): Promise<void> {
    const company = await companyService.getCompanyBySlug(req.params.slug as string);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Company fetched successfully", { company }));
  }

  async update(req: Request, res: Response): Promise<void> {
    const company = await companyService.updateCompany(req.params.id as string, req.body);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Company updated successfully", { company }));
  }

  async delete(req: Request, res: Response): Promise<void> {
    await companyService.deleteCompany(req.params.id as string);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Company deleted successfully", null));
  }

  async list(req: Request, res: Response): Promise<void> {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;

    const result = await companyService.listCompanies({ page, limit }, search);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Companies fetched successfully", result));
  }
}

export const companyController = new CompanyController();
