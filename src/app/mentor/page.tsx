import { AppShell } from "@/components/layout/app-shell";
import { MentorChat } from "@/features/mentor/mentor-chat";

export default function MentorPage() {
  return (
    <AppShell title="Mentor AI">
      <MentorChat />
    </AppShell>
  );
}
