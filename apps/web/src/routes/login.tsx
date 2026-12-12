import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import {
  Field,
  FieldError,
  FieldLabel,
  FieldGroup,
  FieldDescription,
} from "@xsi/ui/components/field";
import { Input } from "@xsi/ui/components/input";
import { Button } from "@xsi/ui/components/button";
import { Logo } from "@/components/logo";

const searchSchema = z.object({
  next: z.string().catch("/"),
});

export const Route = createFileRoute("/login")({
  component: RouteComponent,
  validateSearch: searchSchema,
});

const formSchema = z.object({
  email: z.email(),
});

function RouteComponent() {
  const form = useForm({
    defaultValues: {
      email: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      const { email } = value;
      toast.promise(signIn.magicLink({ email, callbackURL: `${window.location.origin}${next}` }), {
        loading: "Sending magic link...",
        success: (res) => {
          if (res.error) {
            return {
              message: "Error sending magic link",
              description: res.error.message,
              type: "error" as const,
            };
          }
          return {
            message: "Magic link sent",
            description: `Check your email (${email}) for the magic link to sign in.`,
          };
        },
        error: "Error sending magic link",
      });
    },
  });
  const { next } = Route.useSearch();
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-md">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="flex flex-col gap-6 w-full"
        >
          <div className="flex flex-col gap-4">
            <Logo role="user" wordmark />
            <h1 className="font-semibold text-lg">Welcome back</h1>
          </div>
          <FieldGroup>
            <form.Field name="email">
              {(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>Email address</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      required
                      type="email"
                      autoComplete="email"
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="you@example.com"
                    />
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Subscribe selector={(state) => state.isSubmitting}>
              {(isSubmitting) => (
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Sending magic link..." : "Send magic link"}
                </Button>
              )}
            </form.Subscribe>
          </FieldGroup>
          <FieldDescription className="px-6 text-center">
            By clicking continue, you agree to our <a href="#">Terms of Service</a> and{" "}
            <a href="#">Privacy Policy</a>.
          </FieldDescription>
        </form>
      </div>
    </div>
  );
}
