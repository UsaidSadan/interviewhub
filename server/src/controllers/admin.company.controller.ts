import { Request, Response } from "express";
import { companyService } from "../services/company.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";

export class AdminCompanyController {
  async listCompanies(req: Request, res: Response) {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;

    const result = await companyService.listCompanies({ page, limit }, search);

    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Companies fetched successfully", result));
  }

  async createCompany(req: Request, res: Response) {
    const company = await companyService.createCompany(req.body);
    res
      .status(HttpStatus.CREATED)
      .json(new ApiResponse(HttpStatus.CREATED, "Company created successfully", { company }));
  }

  async updateCompany(req: Request, res: Response) {
    const id = req.params.id as string;
    const company = await companyService.updateCompany(id, req.body);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Company updated successfully", { company }));
  }

  async deleteCompany(req: Request, res: Response) {
    const id = req.params.id as string;
    await companyService.deleteCompany(id);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Company deleted successfully", null));
  }
}

export const adminCompanyController = new AdminCompanyController();
