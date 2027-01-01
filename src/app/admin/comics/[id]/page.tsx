import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ComicForm } from "@/components/admin/ComicForm";
import { PageManager } from "@/components/admin/PageManager";
import { ChapterManager } from "@/components/admin/ChapterManager";
import { DeleteComicButton } from "@/components/admin/DeleteComicButton";
import { requireAdminPage } from "@/lib/require-admin";

export default async function EditComicPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminPage();
  const { id } = await params;

  const comic = await prisma.comic.findUnique({
    where: { id },
    include: {
      pages: {
        orderBy: { order: "asc" },
        include: { _count: { select: { panels: true } } },
      },
      chapters: {
        orderBy: { order: "asc" },
      },
    },
  });

  if (!comic) notFound();

  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display mb-8 text-3xl tracking-wide">
          {comic.title}
        </h1>
        <ComicForm
          mode="edit"
          comicId={comic.id}
          initial={{
            title: comic.title,
            sourceWork: comic.sourceWork,
            author: comic.author,
            description: comic.description,
            style: comic.style,
            status: comic.status,
            coverImage: comic.coverImage,
          }}
        />
      </div>

      <ChapterManager comicId={comic.id} chapters={comic.chapters} />

      <PageManager comicId={comic.id} pages={comic.pages} chapters={comic.chapters} />

      <div className="rounded-lg border border-accent/30 bg-accent/5 p-6">
        <h2 className="font-display mb-1 text-xl tracking-wide">
          Danger zone
        </h2>
        <p className="mb-4 text-sm text-muted">
          Permanently delete this comic, all its pages and panels.
        </p>
        <DeleteComicButton
          comicId={comic.id}
          title={comic.title}
          redirectTo="/admin"
          className="rounded border border-accent px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
        />
      </div>
    </div>
  );
}
