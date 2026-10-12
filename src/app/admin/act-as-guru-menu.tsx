"use client"

import { useMemo, useState, useTransition } from "react"
import { toast } from "sonner"
import type { ResearchField } from "@prisma/client"
import { ArrowRight, GraduationCap, Loader2, Search, UserCheck, Users } from "lucide-react"
import { impersonateTeacher } from "@/app/actions/auth"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { FIELDS, FIELD_LABEL, FIELD_TONE } from "@/lib/labels"
import { cn } from "@/lib/utils"

export type TeacherItem = {
  id: string
  userId: string
  name: string
  username: string
  field: ResearchField
  studentCount: number
}

export function ActAsGuruMenu({ teachers }: { teachers: TeacherItem[] }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [fieldFilter, setFieldFilter] = useState<string>("ALL")
  const [pending, startTransition] = useTransition()
  const [activeTargetId, setActiveTargetId] = useState<string | null>(null)

  const filteredTeachers = useMemo(() => {
    return teachers.filter((t) => {
      const matchSearch =
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.username.toLowerCase().includes(search.toLowerCase()) ||
        FIELD_LABEL[t.field].toLowerCase().includes(search.toLowerCase())
      const matchField = fieldFilter === "ALL" || t.field === fieldFilter
      return matchSearch && matchField
    })
  }, [teachers, search, fieldFilter])

  function handleSelect(userId: string, name: string) {
    setActiveTargetId(userId)
    startTransition(async () => {
      const res = await impersonateTeacher(userId)
      if (res?.error) {
        toast.error(res.error)
        setActiveTargetId(null)
      } else {
        toast.success(`Beralih ke akun Guru: ${name}`)
      }
    })
  }

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="border-emerald-600/30 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 hover:text-emerald-900 font-medium shadow-xs"
      >
        <UserCheck className="mr-1.5 size-4" />
        Act As Guru
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85dvh] sm:max-w-xl flex flex-col p-0 overflow-hidden">
          <div className="p-5 pb-3 border-b">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-lg">
                <UserCheck className="size-5 text-emerald-600" />
                Bertindak sebagai Guru (Act As)
              </DialogTitle>
              <DialogDescription>
                Pilih salah satu guru riset untuk masuk dan bertindak sebagai akun guru tersebut. Kamu dapat kembali ke akun admin kapan saja melalui tombol di banner atas.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-4 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Cari nama guru, email, atau bidang..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Filter Bidang */}
              <div className="flex flex-wrap gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setFieldFilter("ALL")}
                  className={cn(
                    "rounded-full px-2.5 py-1 font-medium transition-colors",
                    fieldFilter === "ALL"
                      ? "bg-emerald-600 text-white"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  )}
                >
                  Semua ({teachers.length})
                </button>
                {FIELDS.map((f) => {
                  const count = teachers.filter((t) => t.field === f).length
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFieldFilter(f)}
                      className={cn(
                        "rounded-full px-2.5 py-1 font-medium transition-colors",
                        fieldFilter === f
                          ? "bg-emerald-600 text-white"
                          : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                      )}
                    >
                      {FIELD_LABEL[f]} ({count})
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {teachers.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Belum ada guru terdaftar di sistem.
              </p>
            ) : filteredTeachers.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Tidak ada guru yang cocok dengan pencarian &quot;{search}&quot;.
              </p>
            ) : (
              filteredTeachers.map((t) => {
                const isLoading = pending && activeTargetId === t.userId
                return (
                  <div
                    key={t.id}
                    className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3.5 rounded-xl border transition-colors hover:bg-accent/40"
                  >
                    <div className="min-w-0 flex items-center gap-3">
                      <div className="size-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-800">
                        <GraduationCap className="size-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm truncate">{t.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{t.username}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px] font-medium",
                              FIELD_TONE[t.field].badge
                            )}
                          >
                            {FIELD_LABEL[t.field]}
                          </span>
                          <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                            <Users className="size-3" /> {t.studentCount} siswa
                          </span>
                        </div>
                      </div>
                    </div>

                    <Button
                      size="sm"
                      disabled={pending}
                      onClick={() => handleSelect(t.userId, t.name)}
                      className="w-full sm:w-auto shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white text-xs"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                          Beralih...
                        </>
                      ) : (
                        <>
                          Masuk sebagai Guru
                          <ArrowRight className="ml-1 size-3.5" />
                        </>
                      )}
                    </Button>
                  </div>
                )
              })
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
