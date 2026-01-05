import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";
import { useAuth } from "@/hooks/useAuth";
import { companyService } from "@/lib/api/company.service";
import type { CompanyWithDetails } from "@/lib/api/company.types";
import { FileText, Plus } from "lucide-react";

export default function RecruiterDashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const [company, setCompany] = useState<CompanyWithDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }

    if (user.userType !== "recruiter") {
      router.push("/");
      return;
    }

    fetchCompany();
  }, [user, router]);

  const fetchCompany = async () => {
    try {
      setLoading(true);
      const response = await companyService.getMyCompany();
      setCompany(response.data);
    } catch (err: any) {
      if (err.response?.status === 404) {
        setCompany(null);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user?.firstName}</p>
      </div>

      {!company ? (
        <Card>
          <CardHeader>
            <CardTitle>Setup company profile</CardTitle>
            <CardDescription>Create your company profile to start hiring</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push("/dashboard/company/create")}>
              <Plus className="mr-2 h-4 w-4" />
              Create company profile
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge>{company.status.replace(/_/g, " ")}</Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{company.documents?.length || 0}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Job posts</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">0</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Company info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-sm font-medium">{company.title}</p>
                  <p className="text-sm text-muted-foreground">{company.legalName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{company.email}</p>
                  <p className="text-sm text-muted-foreground">{company.contactNumber}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>{company.title}</CardTitle>
                <CardDescription>{company.legalName}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium">Address</p>
                  <p className="text-sm text-muted-foreground">{company.address}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm text-muted-foreground">{company.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm text-muted-foreground">{company.contactNumber}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Registered</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(company.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <Button variant="outline" onClick={() => router.push(`/dashboard/company/${company.id}/edit`)}>
                  Edit profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Documents</CardTitle>
                <CardDescription>Verification documents</CardDescription>
              </CardHeader>
              <CardContent>
                {company.documents && company.documents.length > 0 ? (
                  <div className="space-y-2">
                    {company.documents.map((doc) => (
                      <div key={doc.id} className="flex items-center gap-4 rounded-lg border p-4">
                        <FileText className="h-4 w-4" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{doc.fileName}</p>
                          <p className="text-xs text-muted-foreground">
                            {doc.documentType.replace(/_/g, " ")} •{" "}
                            {(doc.fileSizeBytes / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No documents uploaded</p>
                )}
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => router.push(`/dashboard/company/${company.id}/documents`)}
                >
                  Manage documents
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </DashboardLayout>
  );
}
