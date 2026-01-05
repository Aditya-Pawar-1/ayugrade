import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { Loader2, Upload, X, Image as ImageIcon } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(2, "Company name must be at least 2 characters").max(200),
  legalName: z.string().min(2, "Legal name must be at least 2 characters").max(200),
  email: z.string().email("Invalid email address"),
  contactNumber: z.string().regex(/^[0-9+\-() ]{7,20}$/, "Invalid phone number"),
  address: z.string().min(10, "Address must be at least 10 characters").max(500),
});

type FormData = z.infer<typeof formSchema>;

export default function CreateCompany() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);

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

  // Check if user already has a company
  useEffect(() => {
    const checkExistingCompany = async () => {
      try {
        const response = await companyService.getMyCompany();
        if (response.data) {
          // User already has a company, redirect to dashboard
          router.push('/dashboard/recruiter');
        }
      } catch (err: any) {
        // 404 means no company exists, which is expected and fine
        // Only log other errors
        if (err.response?.status !== 404) {
          console.error('Unexpected error checking company:', err);
        }
        // If 404, user doesn't have a company, proceed with showing the form
      } finally {
        setChecking(false);
      }
    };

    checkExistingCompany();
  }, [router]);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please select an image file');
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Logo file size must be less than 5MB');
        return;
      }
      setLogoFile(file);
      setError(null);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogoFile(null);
    setLogoPreview(null);
  };

  const onSubmit = async (data: FormData) => {
    setError(null);
    try {
      // Step 1: Create company
      const response = await companyService.createCompany(data);
      const companyId = response.data.company.id;

      // Step 2: Upload logo if provided
      if (logoFile) {
        try {
          await companyService.uploadDocument(companyId, logoFile, 'company_logo');
        } catch (logoErr) {
          console.error('Logo upload error:', logoErr);
          // Don't fail the whole operation if logo upload fails
        }
      }

      // Step 3: Redirect to documents page
      router.push(`/dashboard/company/${companyId}/documents`);
    } catch (err: any) {
      console.error("Create company error:", err);
      console.error("Error response:", err.response?.data);

      // Extract error message from nested error object
      let errorMessage = "Failed to create company profile";

      if (err.response?.data?.error) {
        const errorData = err.response.data.error;
        // If error is an object with message property
        if (typeof errorData === 'object' && errorData.message) {
          errorMessage = errorData.message;
        }
        // If error is a string
        else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);
    }
  };

  if (checking) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Checking...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Create company profile</h1>
          <p className="text-muted-foreground mt-2">Set up your company to start hiring talented candidates</p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-destructive/15 border border-destructive/20 p-4 text-sm text-destructive">
            {error}
          </div>
        )}

        <Card className="shadow-sm">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl">Company information</CardTitle>
            <CardDescription>Provide accurate information for verification</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Company name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Tech Innovators"
                          className="h-11 transition-all placeholder:text-muted-foreground/60"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription className="text-xs">How your company appears to candidates</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="legalName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Legal name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Tech Innovators Private Limited"
                          className="h-11 transition-all placeholder:text-muted-foreground/60"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription className="text-xs">Official registered name</FormDescription>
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
                        <FormLabel className="text-sm font-medium">Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="contact@company.com"
                            className="h-11 transition-all placeholder:text-muted-foreground/60"
                            {...field}
                          />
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
                        <FormLabel className="text-sm font-medium">Phone</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="+91 1234567890"
                            className="h-11 transition-all placeholder:text-muted-foreground/60"
                            {...field}
                          />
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
                      <FormLabel className="text-sm font-medium">Address</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter full company address with city, state, and pincode"
                          className="resize-none min-h-[100px] transition-all placeholder:text-muted-foreground/60"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-3">
                  <Label>Company logo (optional)</Label>

                  {!logoPreview ? (
                    <div className="relative">
                      <input
                        id="logo"
                        type="file"
                        accept="image/*"
                        onChange={handleLogoChange}
                        className="hidden"
                      />
                      <label
                        htmlFor="logo"
                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            PNG, JPG, SVG (Max 5MB)
                          </p>
                        </div>
                      </label>
                    </div>
                  ) : (
                    <div className="relative w-full h-32 border-2 rounded-lg overflow-hidden bg-muted/30">
                      <div className="flex items-center gap-4 p-4 h-full">
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-white border flex-shrink-0">
                          <img
                            src={logoPreview}
                            alt="Logo preview"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{logoFile?.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {logoFile && `${(logoFile.size / 1024).toFixed(2)} KB`}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={removeLogo}
                          className="flex-shrink-0"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="rounded-lg bg-blue-50 border border-blue-200 p-4">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">
                      <ImageIcon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-blue-900">Next step</p>
                      <p className="text-sm text-blue-700 mt-1">
                        After creating your profile, you'll be redirected to upload verification documents (business registration, tax certificates, etc.)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.push("/dashboard/recruiter")}
                    className="flex-1 sm:flex-none"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="flex-1 sm:flex-auto"
                  >
                    {form.formState.isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating profile...
                      </>
                    ) : (
                      "Create company profile"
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
