import { OnboardingForm } from "@/features/onboarding/onboarding-form";

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-5xl py-16">
        <OnboardingForm />
      </div>
    </main>
  );
}
