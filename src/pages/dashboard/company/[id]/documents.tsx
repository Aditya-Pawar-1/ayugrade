import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { companyService } from "@/lib/api/company.service";
import type { CompanyDocument, DocumentType } from "@/lib/api/company.types";
import {
  Upload,
  FileText,
  Trash2,
  CircleCheck,
  CircleAlert,
  Loader2,
  FileCheck,
  Info,
} from "lucide-react";

const DOCUMENT_TYPES: { value: DocumentType; label: string; required: boolean; description: string }[] = [
  {
    value: "business_registration",
    label: "Business Registration",
    required: true,
    description: "Official business registration certificate"
  },
  {
    value: "tax_certificate",
    label: "Tax Certificate",
    required: true,
    description: "Tax identification or GST certificate"
  },
  {
    value: "incorporation_certificate",
    label: "Incorporation Certificate",
    required: false,
    description: "Certificate of incorporation"
  },
  {
    value: "company_logo",
    label: "Company Logo",
    required: false,
    description: "Official company logo or branding"
  },
  {
    value: "other",
    label: "Other Documents",
    required: false,
    description: "Other supporting documents"
  },
];

export default function CompanyDocuments() {
  const router = useRouter();
  const { id } = router.query;
  const [documents, setDocuments] = useState<CompanyDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedDocType, setSelectedDocType] = useState<DocumentType>("business_registration");

  useEffect(() => {
    if (id) {
      fetchDocuments();
    }
  }, [id]);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const response = await companyService.listDocuments(id as string);
      setDocuments(response.data.documents);
    } catch (err: any) {
      setError("Failed to load documents");
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError("File size must be less than 10MB");
        return;
      }

      const allowedTypes = ["application/pdf", "image/jpeg", "image/jpg", "image/png", "image/webp"];
      if (!allowedTypes.includes(file.type)) {
        setError("File type must be PDF, JPG, PNG, or WEBP");
        return;
      }

      setSelectedFile(file);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !id) return;

    try {
      setUploading(true);
      setError(null);
      await companyService.uploadDocument(id as string, selectedFile, selectedDocType);
      setSuccessMessage("Document uploaded successfully!");
      setSelectedFile(null);

      const fileInput = document.getElementById("file-upload") as HTMLInputElement;
      if (fileInput) fileInput.value = "";

      await fetchDocuments();
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to upload document");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (documentId: string) => {
    if (!confirm("Are you sure you want to delete this document?")) return;

    try {
      await companyService.deleteDocument(id as string, documentId);
      setSuccessMessage("Document deleted successfully!");
      await fetchDocuments();
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to delete document");
    }
  };

  const hasRequiredDocuments = () => {
    const requiredTypes = DOCUMENT_TYPES.filter((dt) => dt.required).map((dt) => dt.value);
    return requiredTypes.every((type) =>
      documents.some((doc) => doc.documentType === type)
    );
  };

  const getDocumentTypeInfo = (docType: DocumentType) => {
    return DOCUMENT_TYPES.find((dt) => dt.value === docType);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Loading documents...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Verification documents</h1>
            <p className="text-muted-foreground mt-2">
              Upload required documents to verify your company
            </p>
          </div>
          {hasRequiredDocuments() && (
            <Badge className="gap-1.5">
              <CircleCheck className="h-4 w-4" />
              All required uploaded
            </Badge>
          )}
        </div>

        {/* Messages */}
        {successMessage && (
          <div className="rounded-lg bg-green-50 p-4">
            <div className="flex items-center gap-2 text-green-800 text-sm">
              <CircleCheck className="h-4 w-4" />
              {successMessage}
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-lg bg-red-50 p-4">
            <div className="flex items-center gap-2 text-red-800 text-sm">
              <CircleAlert className="h-4 w-4" />
              {error}
            </div>
          </div>
        )}

        {/* Upload Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Upload new document</CardTitle>
            <CardDescription>
              Select document type and choose file (PDF, JPG, PNG, WEBP - Max 10MB)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Document Type Select */}
            <div className="space-y-2">
              <Label htmlFor="documentType">Document type</Label>
              <select
                id="documentType"
                value={selectedDocType}
                onChange={(e) => setSelectedDocType(e.target.value as DocumentType)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {DOCUMENT_TYPES.map((dt) => (
                  <option key={dt.value} value={dt.value}>
                    {dt.label} {dt.required && "(Required)"}
                  </option>
                ))}
              </select>
              <p className="text-xs text-muted-foreground">
                {DOCUMENT_TYPES.find(dt => dt.value === selectedDocType)?.description}
              </p>
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <Label htmlFor="file-upload">Select file</Label>
              <input
                id="file-upload"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                onChange={handleFileSelect}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1 file:text-sm file:font-medium hover:file:bg-muted/80 cursor-pointer"
              />
            </div>

            {selectedFile && (
              <div className="rounded-lg border bg-muted/30 p-4">
                <div className="flex items-center gap-3">
                  <FileCheck className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{selectedFile.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              </div>
            )}

            <Button
              onClick={handleUpload}
              disabled={!selectedFile || uploading}
              className="w-full"
              size="lg"
            >
              {uploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload document
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Requirements Card */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Info className="h-4 w-4" />
              Required documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {DOCUMENT_TYPES.filter(dt => dt.required).map(dt => (
                <li key={dt.value} className="flex items-center gap-2">
                  {documents.some(doc => doc.documentType === dt.value) ? (
                    <CircleCheck className="h-4 w-4 text-green-600" />
                  ) : (
                    <span className="h-4 w-4 rounded-full border-2 border-muted-foreground" />
                  )}
                  {dt.label}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Uploaded Documents */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Uploaded documents ({documents.length})</CardTitle>
            <CardDescription>
              Manage your uploaded verification documents
            </CardDescription>
          </CardHeader>
          <CardContent>
            {documents.length > 0 ? (
              <div className="space-y-2">
                {documents.map((doc) => {
                  const docInfo = getDocumentTypeInfo(doc.documentType);
                  return (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between rounded-lg border p-4"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="rounded-lg bg-muted p-2.5">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">
                            {doc.fileName}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {docInfo?.label}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {(doc.fileSizeBytes / 1024 / 1024).toFixed(2)} MB
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {new Date(doc.uploadedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(doc.id)}
                        className="text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="rounded-full bg-gray-100 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">No documents uploaded yet</p>
                <p className="text-xs text-muted-foreground">
                  Upload verification documents above to get started
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Button */}
        {hasRequiredDocuments() && (
          <div className="flex justify-center">
            <Button
              onClick={() => router.push("/dashboard/recruiter")}
              size="lg"
              className="bg-green-600 hover:bg-green-700"
            >
              <CircleCheck className="mr-2 h-5 w-5" />
              Continue to Dashboard
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
