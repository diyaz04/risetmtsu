import Link from "next/link"
import type { Chapter, TitleSubmission } from "@prisma/client"
import { Check } from "lucide-react"
import { StatusBadge } from "@/components/status-badge"
import { CHAPTER_STRUCTURE } from "@/lib/chapter-structure"
import { CHAPTER_STATUS_LABEL, CHAPTER_TITLES, TITLE_STATUS_LABEL } from "@/lib/labels"
import { cn } from "@/lib/utils"

/** Stepper: Judul → Bab 1..5. Dipakai di halaman siswa dan guru. */
export function Stepper({ titleApproved, chapters }: { titleApproved: boolean; chapters: Pick<Chapter, "number" | "status">[] }) {
  const steps = [
    { label: "Judul", title: "Pengajuan Judul", desc: "Topik riset & latar belakang singkat", done: titleApproved },
    ...CHAPTER_TITLES.map((t, i) => {
      const def = CHAPTER_STRUCTURE[i + 1]
      return {
        label: `Bab ${i + 1}`,
        title: t,
        desc: def ? def.subchapters.map((s) => `${s.code}. ${s.title}`).join(", ") : t,
        done: chapters.find((c) => c.number === i + 1)?.status === "APPROVED",
      }
    }),
  ]
  const current = steps.findIndex((s) => !s.done)
  const currentStep = current >= 0 ? steps[current] : null

  return (
    <div className="space-y-2.5">
      <ol className="flex items-center gap-2 overflow-x-auto pb-1 text-sm sm:flex-wrap sm:overflow-visible sm:pb-0">
        {steps.map((s, i) => (
          <li key={s.label} className="flex shrink-0 items-center gap-2">
            <span
              title={`${s.label}: ${s.title} (${s.desc})`}
              className={cn(
                "flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 transition-colors",
                s.done && "border-transparent bg-gradient-brand text-white",
                !s.done && i === current && "border-emerald-500 bg-emerald-50/70 text-emerald-800 font-medium",
                !s.done && i !== current && "text-muted-foreground",
              )}
            >
              {s.done && <Check className="size-3.5" />}
              <span>{s.label}</span>
              <span className="hidden lg:inline text-xs opacity-75">· {s.title}</span>
            </span>
            {i < steps.length - 1 && <span className="h-px w-3 bg-border shrink-0" />}
          </li>
        ))}
      </ol>
      {currentStep && (
        <div className="rounded-lg border bg-muted/40 px-3.5 py-2 text-xs text-muted-foreground flex flex-wrap items-center gap-2">
          <span className="font-semibold text-foreground">
            Langkah Saat Ini: {currentStep.label} ({currentStep.title})
          </span>
          <span>·</span>
          <span>{currentStep.desc}</span>
        </div>
      )}
    </div>
  )
}

export function TitleHistory({ submissions }: { submissions: TitleSubmission[] }) {
  if (submissions.length === 0) return <p className="text-sm text-muted-foreground">Belum ada pengajuan judul.</p>
  return (
    <ul className="space-y-3">
      {submissions.map((s) => (
        <li key={s.id} className="rounded-xl border p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <p className="font-medium">{s.title}</p>
            <StatusBadge status={s.status} label={TITLE_STATUS_LABEL[s.status]} />
          </div>
          {s.description && <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>}
          {s.teacherNote && (
            <p className="mt-3 rounded-lg bg-muted p-3 text-sm">
              <span className="font-medium">Catatan guru: </span>
              {s.teacherNote}
            </p>
          )}
          <p className="mt-2 text-xs text-muted-foreground">
            Diajukan {s.createdAt.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </li>
      ))}
    </ul>
  )
}

export function ChapterList({
  chapters,
  hrefFor,
}: {
  chapters: Pick<Chapter, "id" | "number" | "status">[]
  /** Jika diisi, bab yang tidak terkunci menjadi tautan. */
  hrefFor?: (number: number) => string
}) {
  return (
    <ul className="divide-y rounded-xl border">
      {CHAPTER_TITLES.map((title, i) => {
        const num = i + 1
        const def = CHAPTER_STRUCTURE[num]
        const ch = chapters.find((c) => c.number === num)
        const status = ch?.status ?? "LOCKED"
        const row = (
          <div className="flex flex-1 items-start justify-between gap-4 min-w-0">
            <div className="space-y-1.5 min-w-0">
              <p className="font-semibold text-sm sm:text-base">
                Bab {num} · {title}
              </p>
              {def && (
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {def.description}
                </p>
              )}
              {def && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {def.subchapters.map((sub) => (
                    <span
                      key={sub.id}
                      className="inline-flex items-center rounded-md bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                    >
                      {sub.code}. {sub.title}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="shrink-0 pt-0.5">
              <StatusBadge status={status} label={CHAPTER_STATUS_LABEL[status]} />
            </div>
          </div>
        )
        return (
          <li key={title}>
            {hrefFor && status !== "LOCKED" ? (
              <Link
                href={hrefFor(num)}
                className="flex items-center justify-between p-4 transition-colors hover:bg-accent/40"
              >
                {row}
              </Link>
            ) : (
              <div className="flex items-center justify-between p-4 opacity-75">{row}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

