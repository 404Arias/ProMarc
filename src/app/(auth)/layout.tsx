import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { authOptions } from "@/lib/auth"

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (session) {
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-primary/10 to-secondary/10">
      <div className="absolute inset-0 bg-grid-white/10" />
      <div className="relative flex items-center justify-center min-h-screen">
        {children}
      </div>
    </div>
  )
}