"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { Undo2 } from "lucide-react"
import { addComment, reviewChapter, unapproveChapter } from "@/app/actions/review"
import type { FormState } from "@/app/actions/title"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ReviewPanel({ chapterId }: { chapterId: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(reviewChapter, {})
  const ref = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.ok) toast.success("Review tersimpan")
  }, [state])

  return (
    <form ref={ref} action={action} className="space-y-3">
      <input type="hidden" name="chapterId" value={chapterId} />
      <div className="space-y-2">
        <Label htmlFor="note">Catatan untuk siswa (wajib jika minta revisi)</Label>
        <Textarea id="note" name="note" rows={4} />
      </div>
      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" name="decision" value="APPROVED" disabled={pending}>
          ACC Bab
        </Button>
        <Button type="submit" name="decision" value="REVISION" variant="outline" disabled={pending}>
          Minta Revisi
        </Button>
      </div>
    </form>
  )
}

export function CommentForm({ chapterId }: { chapterId: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(addComment, {})
  const ref = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.ok) {
      toast.success("Catatan ditambahkan")
      ref.current?.reset()
    }
  }, [state])

  return (
    <form ref={ref} action={action} className="space-y-2">
      <input type="hidden" name="chapterId" value={chapterId} />
      <Textarea name="body" rows={2} placeholder="Tambah catatan..." />
      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      <Button type="submit" variant="outline" size="sm" disabled={pending}>
        Kirim Catatan
      </Button>
    </form>
  )
}

export function UnapproveChapterPanel({
  chapterId,
  size = "default",
  className,
}: {
  chapterId: string
  size?: "default" | "sm"
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const [state, action, pending] = useActionState<FormState, FormData>(unapproveChapter, {})
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.ok) {
      toast.success("ACC berhasil dibatalkan. Siswa kini dapat mengedit bab ini kembali.")
      setOpen(false)
    }
  }, [state])

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size={size}
        className={className ?? "border-rose-300 text-rose-700 hover:bg-rose-50 hover:text-rose-800"}
        onClick={() => setOpen(true)}
      >
        <Undo2 className="size-4" />
        Batalkan ACC
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <form ref={formRef} action={action} className="space-y-4">
            <input type="hidden" name="chapterId" value={chapterId} />
            <DialogHeader>
              <DialogTitle>Batalkan ACC Bab Ini?</DialogTitle>
              <DialogDescription>
                Status bab akan dikembalikan ke status Revisi sehingga siswa dapat membuka dan mengedit kembali pekerjaannya.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-2">
              <Label htmlFor="unapprove-chapter-note">Catatan untuk siswa (opsional)</Label>
              <Textarea
                id="unapprove-chapter-note"
                name="note"
                rows={3}
                placeholder="Contoh: Silakan perbaiki bagian metodologi dan lengkapi data..."
              />
            </div>

            {state.error && <p className="text-sm text-destructive">{state.error}</p>}

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={pending}>
                Batal
              </Button>
              <Button type="submit" variant="destructive" disabled={pending}>
                {pending ? "Membatalkan..." : "Ya, Batalkan ACC"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}

