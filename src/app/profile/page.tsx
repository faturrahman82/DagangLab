import { AppShell } from "@/components/layout/app-shell";
import { ProfileForm } from "@/features/profile/profile-forms";

export default function ProfilePage() {
  return (
    <AppShell title="Profil">
      <ProfileForm />
    </AppShell>
  );
}
