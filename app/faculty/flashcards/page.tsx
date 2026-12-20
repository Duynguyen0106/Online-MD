import { AppShell } from "@/components/shared/app-shell";
import { FlashcardEditor } from "@/components/faculty/flashcard-editor";
import { requireRole } from "@/lib/auth/require-role";
import { getAllLessons } from "@/lib/curriculum/accessors";
import { listFacultyFlashcards } from "@/lib/demo/admin-store";

export default async function FacultyFlashcardsPage() {
  await requireRole(["faculty", "admin"]);
  const [lessons, cards] = await Promise.all([
    getAllLessons(),
    listFacultyFlashcards(),
  ]);

  return (
    <AppShell title="Faculty flashcards">
      <FlashcardEditor
        cards={cards}
        lessons={lessons.map((l) => ({ id: l.id, title: l.title }))}
      />
    </AppShell>
  );
}
