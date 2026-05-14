import { AppShell } from "@/components/layout/app-shell";
import { GlossaryList } from "@/features/glossary/glossary-list";

export default function GlossaryPage() {
  return (
    <AppShell title="Glosarium">
      <GlossaryList />
    </AppShell>
  );
}
