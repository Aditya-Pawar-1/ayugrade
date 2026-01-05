export type CompanyStatus = 'pending_verification' | 'verified' | 'rejected';

export type DocumentType =
  | 'business_registration'
  | 'tax_certificate'
  | 'company_logo'
  | 'incorporation_certificate'
  | 'other';

export interface Company {
  id: string;
  recruiterId: string;
  title: string;
  legalName: string;
  address: string;
  email: string;
  contactNumber: string;
  logoUrl: string | null;
  status: CompanyStatus;
  rejectionReason: string | null;
  verifiedAt: string | null;
  verifiedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CompanyDocument {
  id: string;
  companyId: string;
  documentType: DocumentType;
  fileName: string;
  fileUrl: string;
  fileSizeBytes: number;
  mimeType: string;
  uploadedAt: string;
}

export interface CompanyVerificationLog {
  id: string;
  companyId: string;
  adminId: string;
  action: 'verified' | 'rejected' | 'pending' | 'resubmitted';
  oldStatus: CompanyStatus | null;
  newStatus: CompanyStatus;
  comment: string | null;
  createdAt: string;
}

export interface CompanyWithDetails extends Company {
  recruiter?: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    createdAt: string;
  };
  documents?: CompanyDocument[];
  verificationLogs?: CompanyVerificationLog[];
}

export interface CreateCompanyRequest {
  title: string;
  legalName: string;
  address: string;
  email: string;
  contactNumber: string;
  logoUrl?: string;
}

export interface UpdateCompanyRequest {
  title?: string;
  legalName?: string;
  address?: string;
  email?: string;
  contactNumber?: string;
  logoUrl?: string;
}

export interface CreateCompanyResponse {
  success: boolean;
  message: string;
  data: {
    company: Company;
  };
}

export interface GetCompanyResponse {
  success: boolean;
  message: string;
  data: CompanyWithDetails;
}

export interface UploadDocumentResponse {
  success: boolean;
  message: string;
  data: {
    document: CompanyDocument;
  };
}

export interface ListDocumentsResponse {
  success: boolean;
  message: string;
  data: {
    documents: CompanyDocument[];
  };
}

export interface GetVerificationLogsResponse {
  success: boolean;
  message: string;
  data: {
    logs: CompanyVerificationLog[];
  };
}
