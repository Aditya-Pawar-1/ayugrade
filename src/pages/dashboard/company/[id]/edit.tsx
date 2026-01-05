import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { companyService } from "@/lib/api/company.service";
import type { CompanyWithDetails } from "@/lib/api/company.types";
import { Building2, Loader2, Info, AlertCircle } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(2, "Company name must be at least 2 characters").max(200),
  legalName: z.string().min(2, "Legal name must be at least 2 characters").max(200),
  email: z.string().email("Invalid email address"),
  contactNumber: z.string().regex(/^[0-9+\-() ]{7,20}$/, "Invalid phone number"),
  address: z.string().min(10, "Address must be at least 10 characters").max(500),
});

type FormData = z.infer<typeof formSchema>;

export default function EditCompany() {
  const router = useRouter();
  const { id } = router.query;
  const [company, setCompany] = useState<CompanyWithDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      legalName: "",
      email: "",
      contactNumber: "",
      address: "",
    },
  });

  useEffect(() => {
    if (id) {
      fetchCompany();
    }
  }, [id]);

  const fetchCompany = async () => {
    try {
      setLoading(true);
      const response = await companyService.getMyCompany();
      setCompany(response.data);
      form.reset({
        title: response.data.title,
        legalName: response.data.legalName,
        email: response.data.email,
        contactNumber: response.data.contactNumber,
        address: response.data.address,
      });
    } catch (err: any) {
      setError("Failed to load company details");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: FormData) => {
    if (!id) return;
    setError(null);
    try {
      await companyService.updateCompany(id as string, data);
      router.push("/dashboard/recruiter");
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to update company profile");
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Loading company details...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!company) {
    return (
      <DashboardLayout>
        <Card className="mx-auto max-w-md border-0 shadow-sm">
          <CardContent className="flex flex-col items-center py-12">
            <AlertCircle className="h-12 w-12 text-gray-400 mb-4" />
            <h2 className="text-lg font-semibold mb-2">Company Not Found</h2>
            <p className="text-sm text-muted-foreground mb-4">
              We couldn't find your company profile.
            </p>
            <Button onClick={() => router.push("/dashboard/recruiter")}>
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-purple-100 p-2">
              <Building2 className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Edit Company Profile</h1>
              <p className="text-sm text-muted-foreground">
                Update your company information
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 p-4">
            <div className="flex items-center gap-2 text-red-800 text-sm">
              <Info className="h-4 w-4" />
              {error}
            </div>
          </div>
        )}

        {company.status === "rejected" && company.rejectionReason && (
          <div className="rounded-lg bg-amber-50 p-4">
            <p className="text-sm font-medium text-amber-900 mb-2">
              Previous Rejection Reason
            </p>
            <p className="text-sm text-amber-800">{company.rejectionReason}</p>
          </div>
        )}

        {/* Form Card */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
            <CardDescription>
              Update your company details for verification
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Display Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Tech Innovators" {...field} />
                      </FormControl>
                      <FormDescription>
                        How your company appears to candidates
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="legalName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Legal Company Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Tech Innovators Private Limited" {...field} />
                      </FormControl>
                      <FormDescription>
                        Official registered name
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid gap-6 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="contact@company.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contactNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contact Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91 1234567890" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Address</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Full company address"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="rounded-md bg-muted p-4 text-sm text-muted-foreground">
                  <p>
                    <strong>Note:</strong> Upload your company logo as a document in the Documents section.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.push("/dashboard/recruiter")}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                  >
                    {form.formState.isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Updating...
                      </>
                    ) : (
                      "Update Company Profile"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
