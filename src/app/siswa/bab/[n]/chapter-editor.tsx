"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import type { JSONContent } from "@tiptap/react"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Info,
  Loader2,
  Save,
  Send,
  TriangleAlert,
} from "lucide-react"
import { toast } from "sonner"
import { saveChapter, submitChapter } from "@/app/actions/chapter"
import { DocEditor } from "@/components/doc-editor"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  CHAPTER_STRUCTURE,
  countTotalWords,
  countWordsInDoc,
  hasSubChapterContent,
  parseChapterContent,
  type MultiSectionDoc,
  type SubChapter,
} from "@/lib/chapter-structure"
import { cn } from "@/lib/utils"

type SaveState = "saved" | "dirty" | "saving" | "error"
const AUTOSAVE_MS = 2000

/** Panel materi panduan per sub-bab dengan daftar konten wajib yang bisa di-expand */
function GuidancePanel({ sub, wordCount }: { sub: SubChapter; wordCount: number }) {
  const [open, setOpen] = useState(true)

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 overflow-hidden">
      {/* Header selalu tampil */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex flex-wrap items-center justify-between gap-2 p-4 text-left hover:bg-emerald-50/60 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-emerald-700 px-2 py-0.5 text-xs font-semibold text-white">
            Halaman Kerja {sub.code}
          </span>
          <h2 className="font-semibold text-foreground text-sm sm:text-base">{sub.title}</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground font-medium">{wordCount} kata</span>
          <span className="flex items-center gap-1 text-xs font-medium text-emerald-700">
            <ClipboardList className="size-3.5" />
            Materi Panduan
            {open ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
          </span>
        </div>
      </button>

      {/* Body expandable */}
      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-emerald-100">
          {/* Deskripsi singkat */}
          <p className="text-xs text-muted-foreground pt-3">{sub.description}</p>

          {/* Daftar konten yang wajib ada */}
          <div className="rounded-lg border border-emerald-200 bg-white p-3.5 space-y-2">
            <p className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
              <ClipboardList className="size-3.5" />
              Konten yang wajib ada di bagian ini:
            </p>
            <ul className="space-y-1.5">
              {sub.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-emerald-950">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-800">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Panduan cara penulisan */}
          <div className="rounded-lg border border-emerald-100 bg-emerald-50/60 p-3 text-xs text-emerald-950">
            <span className="font-semibold text-emerald-800 flex items-center gap-1.5">
              <Info className="size-3.5" /> Tips Penulisan:
            </span>
            <p className="mt-1 leading-relaxed text-emerald-900">{sub.guidance}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export function ChapterEditor({
  chapterId,
  chapterNumber,
  initialContent,
  editable,
}: {
  chapterId: string
  chapterNumber: number
  initialContent: unknown
  editable: boolean
}) {
  const router = useRouter()
  const chapterDef = CHAPTER_STRUCTURE[chapterNumber]
  const subchapters = chapterDef?.subchapters ?? []

  // Inisialisasi map sub-bab
  const initialSections = useMemo(() => {
    return parseChapterContent(chapterNumber, initialContent)
  }, [chapterNumber, initialContent])

  const [activeSubId, setActiveSubId] = useState<string>(subchapters[0]?.id ?? "")
  const [sections, setSections] = useState<Record<string, JSONContent | null>>(initialSections)
  const sectionsRef = useRef<Record<string, JSONContent | null>>(initialSections)
  const activeSubIdRef = useRef<string>(activeSubId)
  activeSubIdRef.current = activeSubId

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const dirty = useRef(false)
  const [saveState, setSaveState] = useState<SaveState>("saved")
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Hitung jumlah kata per sub-bab
  const wordsPerSub = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const sub of subchapters) {
      counts[sub.id] = countWordsInDoc(sections[sub.id])
    }
    return counts
  }, [subchapters, sections])

  const totalWords = useMemo(() => countTotalWords(sections), [sections])

  // Menyimpan seluruh struktur bab ke server
  const persist = useCallback(async () => {
    if (timer.current) clearTimeout(timer.current)
    if (!dirty.current) return true

    dirty.current = false
    setSaveState("saving")

    const payload: MultiSectionDoc = {
      type: "multisection",
      sections: sectionsRef.current,
    }

    const res = await saveChapter(chapterId, JSON.stringify(payload))
    if ("error" in res) {
      dirty.current = true
      setSaveState("error")
      toast.error(res.error)
      return false
    }

    setSaveState(dirty.current ? "dirty" : "saved")
    return true
  }, [chapterId])

  // Menangani perubahan ketikan di sub-bab yang aktif
  function handleChange(json: JSONContent, _wordCount: number) {
    const curId = activeSubIdRef.current
    sectionsRef.current = {
      ...sectionsRef.current,
      [curId]: json,
    }
    setSections(sectionsRef.current)
    dirty.current = true
    setSaveState("dirty")

    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(persist, AUTOSAVE_MS)
  }

  // Pindah ke sub-bab lain dengan auto-save sub-bab saat ini
  async function switchSubChapter(newSubId: string) {
    if (newSubId === activeSubId) return
    if (dirty.current) {
      await persist()
    }
    setActiveSubId(newSubId)
  }

  // Ctrl/Cmd+S dan peringatan sebelum tab ditutup
  useEffect(() => {
    if (!editable) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault()
        persist().then((ok) => ok && toast.success("Tersimpan"))
      }
    }
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty.current) e.preventDefault()
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("beforeunload", onBeforeUnload)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("beforeunload", onBeforeUnload)
      if (timer.current) clearTimeout(timer.current)
    }
  }, [editable, persist])

  async function handleSubmit() {
    if (dirty.current) {
      await persist()
    }
    setSubmitting(true)
    const payload: MultiSectionDoc = {
      type: "multisection",
      sections: sectionsRef.current,
    }
    const res = await submitChapter(chapterId, JSON.stringify(payload))
    setSubmitting(false)
    if ("error" in res) {
      toast.error(res.error)
      return
    }
    dirty.current = false
    setConfirmOpen(false)
    toast.success("Bab berhasil dikirim ke guru")
    router.refresh()
  }

  const activeIndex = subchapters.findIndex((s) => s.id === activeSubId)
  const activeSub = subchapters[activeIndex] ?? subchapters[0]
  const prevSub = activeIndex > 0 ? subchapters[activeIndex - 1] : null
  const nextSub = activeIndex < subchapters.length - 1 ? subchapters[activeIndex + 1] : null

  const indicator = {
    saved: { icon: <Check className="size-3.5" />, text: "Tersimpan", cls: "text-emerald-700" },
    dirty: { icon: null, text: "Belum disimpan", cls: "text-muted-foreground" },
    saving: { icon: <Loader2 className="size-3.5 animate-spin" />, text: "Menyimpan...", cls: "text-muted-foreground" },
    error: { icon: <TriangleAlert className="size-3.5" />, text: "Gagal menyimpan", cls: "text-destructive" },
  }[saveState]

  return (
    <div className="space-y-4">
      {/* Top Action Bar (Hanya saat editable) */}
      {editable && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-muted/20 p-3 sm:px-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className={`flex items-center gap-1.5 font-medium ${indicator.cls}`}>
              {indicator.icon}
              {indicator.text}
            </span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">
              Sub-bagian ini: <strong>{wordsPerSub[activeSub.id] ?? 0}</strong> kata
            </span>
            <span className="hidden sm:inline text-muted-foreground">·</span>
            <span className="hidden sm:inline text-muted-foreground">
              Total Bab: <strong>{totalWords}</strong> kata
            </span>
          </div>

          <div className="flex w-full gap-2 sm:w-auto">
            <Button
              className="flex-1 sm:flex-none"
              variant="outline"
              size="sm"
              onClick={() => persist().then((ok) => ok && toast.success("Tersimpan"))}
              disabled={saveState === "saving"}
            >
              <Save className="size-4" /> Simpan
            </Button>
            <Button
              className="flex-1 sm:flex-none"
              size="sm"
              onClick={() => persist().then((ok) => ok && setConfirmOpen(true))}
            >
              <Send className="size-4" /> Kirim ke Guru
            </Button>
          </div>
        </div>
      )}

      {/* Tabs Pilihan Halaman Kerja Sub-Judul */}
      <div className="space-y-1.5">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-0.5">
          Halaman Kerja Sub-Judul:
        </p>
        <div className="flex flex-wrap gap-2">
          {subchapters.map((sub) => {
            const isFilled = hasSubChapterContent(sections[sub.id])
            const isActive = activeSubId === sub.id
            const count = wordsPerSub[sub.id] ?? 0

            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => switchSubChapter(sub.id)}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all text-left",
                  isActive
                    ? "border-emerald-600 bg-emerald-600 text-white shadow-xs"
                    : "border-border bg-white text-foreground hover:bg-accent/60"
                )}
              >
                <span
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                    isActive
                      ? "bg-white/20 text-white"
                      : isFilled
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {isFilled ? <Check className="size-3" /> : sub.code}
                </span>

                <div className="min-w-0">
                  <p className="font-semibold leading-tight">{sub.title}</p>
                  <p
                    className={cn(
                      "text-[10px] leading-tight mt-0.5",
                      isActive ? "text-emerald-100" : "text-muted-foreground"
                    )}
                  >
                    {isFilled ? `${count} kata` : "Belum diisi"}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Kartu Panduan Sub-Judul Aktif */}
      <GuidancePanel sub={activeSub} wordCount={wordsPerSub[activeSub.id] ?? 0} />

      {/* Editor Dokumen untuk Sub-Judul ini */}
      <DocEditor
        key={activeSubId}
        initialContent={sections[activeSubId]}
        editable={editable}
        onChange={handleChange}
        headerBanner={
          activeSub ? (
            <div className="mb-4 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 not-prose print:hidden">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="rounded bg-emerald-700 px-2 py-0.5 text-[11px] font-bold text-white tracking-wide">
                  Penomoran Otomatis Sistem
                </span>
                <span className="text-sm font-bold text-emerald-900">
                  {activeSub.code}. {activeSub.title}
                </span>
              </div>
              <p className="text-xs text-emerald-700">
                Judul sub-bab ini <strong>sudah diatur otomatis</strong> oleh sistem — kamu tidak perlu mengetik judul atau nomornya lagi. Langsung tuliskan isi pembahasanmu di bawah ini.
              </p>
            </div>
          ) : undefined
        }
      />

      {/* Tombol Navigasi Antar Sub-Halaman */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {prevSub ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => switchSubChapter(prevSub.id)}
          >
            <ArrowLeft className="mr-1.5 size-4" />
            Sebelumnya: {prevSub.code}. {prevSub.title}
          </Button>
        ) : (
          <div />
        )}

        {nextSub ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => switchSubChapter(nextSub.id)}
            className="ml-auto border-emerald-600/40 text-emerald-800 hover:bg-emerald-50"
          >
            Lanjut ke: {nextSub.code}. {nextSub.title}
            <ArrowRight className="ml-1.5 size-4" />
          </Button>
        ) : editable ? (
          <Button
            type="button"
            size="sm"
            onClick={() => persist().then((ok) => ok && setConfirmOpen(true))}
            className="ml-auto"
          >
            <Send className="mr-1.5 size-4" />
            Semua Sub-Bab Selesai · Kirim ke Guru
          </Button>
        ) : null}
      </div>

      {/* Dialog Konfirmasi Pengiriman ke Guru */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Kirim Bab ke Guru Pembimbing?</DialogTitle>
            <DialogDescription>
              Setelah dikirim, bab tidak dapat diedit kembali sampai guru memberikan review. Pastikan seluruh sub-bagian sudah selesai dikerjakan.
            </DialogDescription>
          </DialogHeader>

          {/* Checklist Status Sub-Bagian */}
          <div className="space-y-2 py-1 text-xs">
            <p className="font-semibold text-muted-foreground">Ringkasan Isi Bab:</p>
            <ul className="divide-y rounded-lg border bg-muted/20">
              {subchapters.map((sub) => {
                const isFilled = hasSubChapterContent(sections[sub.id])
                const count = wordsPerSub[sub.id] ?? 0
                return (
                  <li key={sub.id} className="flex items-center justify-between p-2.5">
                    <span className="font-medium">
                      {sub.code}. {sub.title}
                    </span>
                    {isFilled ? (
                      <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="size-3.5" />
                        {count} kata
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-amber-600 font-medium">
                        <AlertTriangle className="size-3.5" />
                        Belum diisi
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)} disabled={submitting}>
              Batal
            </Button>
            <Button onClick={handleSubmit} disabled={submitting}>
              {submitting ? "Mengirim..." : "Ya, Kirim ke Guru"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
