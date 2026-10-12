"use client"

import { useMemo, useState } from "react"
import type { JSONContent } from "@tiptap/react"
import { BookOpen, Check, ClipboardList, FileText, Info } from "lucide-react"
import { DocEditor } from "@/components/doc-editor"
import {
  CHAPTER_STRUCTURE,
  countWordsInDoc,
  getMergedChapterDoc,
  hasSubChapterContent,
  parseChapterContent,
} from "@/lib/chapter-structure"
import { cn } from "@/lib/utils"

export function ChapterViewer({
  chapterNumber,
  rawContent,
}: {
  chapterNumber: number
  rawContent: unknown
}) {
  const chapterDef = CHAPTER_STRUCTURE[chapterNumber]
  const subchapters = chapterDef?.subchapters ?? []

  const sections = useMemo(() => {
    return parseChapterContent(chapterNumber, rawContent)
  }, [chapterNumber, rawContent])

  const [activeTab, setActiveTab] = useState<string>(subchapters[0]?.id ?? "all")

  const mergedDoc = useMemo(() => {
    return getMergedChapterDoc(chapterNumber, rawContent)
  }, [chapterNumber, rawContent])

  const activeSub = subchapters.find((s) => s.id === activeTab)

  return (
    <div className="space-y-4">
      {/* Tab Navigation per Sub-Judul */}
      <div className="flex flex-wrap items-center gap-1.5 border-b pb-2">
        {subchapters.map((sub) => {
          const doc = sections[sub.id]
          const filled = hasSubChapterContent(doc)
          const words = countWordsInDoc(doc)
          const isActive = activeTab === sub.id

          return (
            <button
              key={sub.id}
              type="button"
              onClick={() => setActiveTab(sub.id)}
              className={cn(
                "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all",
                isActive
                  ? "border-emerald-600 bg-emerald-600 text-white shadow-xs"
                  : "border-border bg-white text-muted-foreground hover:bg-accent/60 hover:text-foreground"
              )}
            >
              <span>{sub.code}.</span>
              <span>{sub.title}</span>
              {filled ? (
                <span
                  className={cn(
                    "ml-0.5 inline-flex items-center rounded-full px-1.5 py-0.2 text-[10px]",
                    isActive ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-800"
                  )}
                >
                  <Check className="mr-0.5 size-2.5" />
                  {words} kata
                </span>
              ) : (
                <span
                  className={cn(
                    "ml-0.5 rounded-full px-1.5 py-0.2 text-[10px]",
                    isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                  )}
                >
                  kosong
                </span>
              )}
            </button>
          )
        })}

        {/* Tab Lihat Seluruh Bab */}
        <button
          type="button"
          onClick={() => setActiveTab("all")}
          className={cn(
            "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ml-auto",
            activeTab === "all"
              ? "border-primary bg-primary text-primary-foreground shadow-xs"
              : "border-border bg-white text-muted-foreground hover:bg-accent/60 hover:text-foreground"
          )}
        >
          <BookOpen className="size-3.5" />
          <span>Seluruh Bab</span>
        </button>
      </div>

      {/* Konten Tab Aktif */}
      {activeTab === "all" ? (
        <div className="space-y-3">
          <div className="rounded-lg border bg-muted/30 p-3 text-xs text-muted-foreground flex items-center gap-2">
            <FileText className="size-4 shrink-0 text-primary" />
            <span>Menampilkan gabungan seluruh sub-bagian bab ini secara berurutan.</span>
          </div>
          <DocEditor initialContent={mergedDoc} editable={false} />
        </div>
      ) : activeSub ? (
        <div className="space-y-3">
          {/* Panduan & Keterangan Sub-Judul */}
          <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/40 overflow-hidden">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-4">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-xs font-semibold text-white">
                  Sub-Bagian {activeSub.code}
                </span>
                <h3 className="font-semibold text-foreground text-sm">{activeSub.title}</h3>
              </div>
              <span className="text-xs text-muted-foreground">
                {countWordsInDoc(sections[activeSub.id])} kata
              </span>
            </div>
            {/* Body */}
            <div className="px-4 pb-4 space-y-3 border-t border-emerald-100">
              <p className="text-xs text-muted-foreground pt-3">{activeSub.description}</p>
              {/* Checklist konten wajib */}
              <div className="rounded-lg border border-emerald-200 bg-white p-3 space-y-2">
                <p className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                  <ClipboardList className="size-3.5" />
                  Konten yang wajib ada di bagian ini:
                </p>
                <ul className="space-y-1.5">
                  {activeSub.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-emerald-950">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-800">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Tips penulisan */}
              <div className="rounded-lg border border-emerald-100 bg-white/80 p-2.5 text-xs text-emerald-950">
                <span className="font-semibold text-emerald-800 flex items-center gap-1">
                  <Info className="size-3.5" /> Panduan:
                </span>
                <p className="mt-0.5 text-emerald-900">{activeSub.guidance}</p>
              </div>
            </div>
          </div>

          {/* Editor Dokumen Sub-Bagian */}
          {hasSubChapterContent(sections[activeSub.id]) ? (
            <DocEditor
              key={activeSub.id}
              initialContent={sections[activeSub.id] as JSONContent}
              editable={false}
              headerBanner={
                <div className="mb-4 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 not-prose">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="rounded bg-sky-700 px-2 py-0.5 text-[11px] font-bold text-white tracking-wide">
                      Penomoran Otomatis Sistem
                    </span>
                    <span className="text-sm font-bold text-sky-900">
                      {activeSub.code}. {activeSub.title}
                    </span>
                  </div>
                  <p className="text-xs text-sky-700">
                    Sub-judul ini dikelola otomatis oleh sistem dan akan tampil pada dokumen Word dan cetakan PDF.
                  </p>
                </div>
              }
            />
          ) : (
            <div className="rounded-xl border border-dashed py-12 text-center text-sm text-muted-foreground">
              Sub-bagian ini belum diisi oleh siswa.
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}
