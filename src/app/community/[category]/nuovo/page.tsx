import { notFound } from "next/navigation";
import { FORUM_CATEGORIES } from "@/data/forumCategories";
import NewThreadForm from "@/components/NewThreadForm";

export default async function NewThreadPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = FORUM_CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-1 text-2xl font-bold">Nuovo Thread</h1>
      <p className="mb-6 text-sm text-muted">in {cat.name}</p>
      <NewThreadForm categorySlug={category} />
    </div>
  );
}
