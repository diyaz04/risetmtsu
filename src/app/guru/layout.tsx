import { AppShell } from "@/components/app-shell"
import { requireRole } from "@/lib/auth"
import { readSession } from "@/lib/session"

const FIELD_LABEL = { AGAMA: "Riset Agama", HUMANIORA: "Riset Humaniora", SAINS: "Riset Sains" } as const

export default async function GuruLayout({ children }: { children: React.ReactNode }) {
  const [user, session] = await Promise.all([requireRole("TEACHER"), readSession()])
  const label = user.teacher ? `Guru ${FIELD_LABEL[user.teacher.field]}` : "Guru Riset"
  return (
    <AppShell
      roleLabel={label}
      userName={user.name}
      impersonatorName={session?.impersonatorName}
      nav={[
        { href: "/guru", label: "Dashboard" },
        { href: "/guru/siswa", label: "Siswa Saya" },
        { href: "/guru/pool", label: "Pool Siswa" },
      ]}
    >
      {children}
    </AppShell>
  )
}
