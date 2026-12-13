import { AuthCard } from "@/components/AuthCard";
import { RegisterForm } from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthCard title="Create your account" subtitle="It takes less than a minute" footer={{ text: "Already have an account?", href: "/login", label: "Sign in" }}>
      <RegisterForm />
    </AuthCard>
  );
}
