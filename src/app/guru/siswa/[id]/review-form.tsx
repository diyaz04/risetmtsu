"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { Undo2 } from "lucide-react"
import { reviewTitle, unapproveTitle, type FormState } from "@/app/actions/title"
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

export function ReviewForm({ submissionId }: { submissionId: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(reviewTitle, {})

  useEffect(() => {
    if (state.ok) toast.success("Review tersimpan")
  }, [state])

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="submissionId" value={submissionId} />
      <div className="space-y-2">
        <Label htmlFor="note">Catatan (wajib jika revisi atau tolak)</Label>
        <Textarea id="note" name="note" rows={3} />
      </div>
      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" name="decision" value="APPROVED" disabled={pending}>
          Setujui Judul
        </Button>
        <Button type="submit" name="decision" value="REVISION" variant="outline" disabled={pending}>
          Minta Revisi
        </Button>
        <Button type="submit" name="decision" value="REJECTED" variant="destructive" disabled={pending}>
          Tolak
        </Button>
      </div>
    </form>
  )
}

export function UnapproveTitleButton({ submissionId }: { submissionId: string }) {
  const [open, setOpen] = useState(false)
  const [state, formAction, pending] = useActionState<FormState, FormData>(unapproveTitle, {})
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.ok) {
      toast.success("ACC judul berhasil dibatalkan")
      setOpen(false)
    }
  }, [state])

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="border-rose-300 text-rose-700 hover:bg-rose-50 hover:text-rose-800"
        onClick={() => setOpen(true)}
      >
        <Undo2 className="mr-1.5 size-4" /> Batalkan ACC Judul
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <form ref={formRef} action={formAction} className="space-y-4">
            <input type="hidden" name="submissionId" value={submissionId} />
            <DialogHeader>
              <DialogTitle>Batalkan ACC Judul?</DialogTitle>
              <DialogDescription>
                Status judul akan dikembalikan ke Revisi sehingga siswa dapat mengajukan perbaikan judul riset.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-2">
              <Label htmlFor="unapprove-title-note">Catatan revisi untuk siswa (opsional)</Label>
              <Textarea
                id="unapprove-title-note"
                name="note"
                rows={3}
                placeholder="Contoh: Perlu penyesuaian fokus penelitian..."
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

