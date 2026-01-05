import { axiosInstance } from './client';
import type {
  CreateCompanyRequest,
  UpdateCompanyRequest,
  CreateCompanyResponse,
  GetCompanyResponse,
  UploadDocumentResponse,
  ListDocumentsResponse,
  GetVerificationLogsResponse,
  DocumentType,
} from './company.types';

export class CompanyService {
  /**
   * Create a new company profile
   */
  async createCompany(data: CreateCompanyRequest): Promise<CreateCompanyResponse> {
    const response = await axiosInstance.post<CreateCompanyResponse>('/api/companies', data);
    return response.data;
  }

  /**
   * Get my company profile
   */
  async getMyCompany(): Promise<GetCompanyResponse> {
    const response = await axiosInstance.get<GetCompanyResponse>('/api/companies/my-company');
    return response.data;
  }

  /**
   * Update company profile
   */
  async updateCompany(companyId: string, data: UpdateCompanyRequest): Promise<CreateCompanyResponse> {
    const response = await axiosInstance.patch<CreateCompanyResponse>(
      `/api/companies/${companyId}`,
      data
    );
    return response.data;
  }

  /**
   * Upload a document for company verification
   */
  async uploadDocument(
    companyId: string,
    file: File,
    documentType: DocumentType
  ): Promise<UploadDocumentResponse> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);

    const response = await axiosInstance.post<UploadDocumentResponse>(
      `/api/companies/${companyId}/documents`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  }

  /**
   * List all documents for a company
   */
  async listDocuments(companyId: string): Promise<ListDocumentsResponse> {
    const response = await axiosInstance.get<ListDocumentsResponse>(
      `/api/companies/${companyId}/documents`
    );
    return response.data;
  }

  /**
   * Delete a document
   */
  async deleteDocument(companyId: string, documentId: string): Promise<void> {
    await axiosInstance.delete(`/api/companies/${companyId}/documents/${documentId}`);
  }

  /**
   * Get verification logs for a company
   */
  async getVerificationLogs(companyId: string): Promise<GetVerificationLogsResponse> {
    const response = await axiosInstance.get<GetVerificationLogsResponse>(
      `/api/companies/${companyId}/verification-logs`
    );
    return response.data;
  }
}

// Export singleton instance
export const companyService = new CompanyService();
