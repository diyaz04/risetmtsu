import { notFound, redirect } from "next/navigation"
import { PrintView } from "@/components/print-view"
import { getMergedChapterDoc } from "@/lib/chapter-structure"
import { loadChapterForExport } from "@/lib/export-access"

export const metadata = { title: "Cetak Bab" }

export default async function CetakBabPage({ params }: { params: Promise<{ chapterId: string }> }) {
  const { chapterId } = await params
  const res = await loadChapterForExport(chapterId)
  if ("denied" in res) {
    if (res.denied === 401) redirect("/login")
    notFound()
  }
  if (!res.chapter.content) notFound()

  const merged = getMergedChapterDoc(res.chapter.number, res.chapter.content)
  return <PrintView chapters={[{ key: res.chapter.id, content: merged }]} />
}
