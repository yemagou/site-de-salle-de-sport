import { RegisterForm } from "@/components/auth/register-form"
import Link from "next/link"
import { Dumbbell } from "lucide-react"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-background via-background to-primary/5">
      <Link href="/" className="flex items-center gap-2 font-bold text-2xl mb-8">
        <Dumbbell className="h-8 w-8 text-primary" />
        <span>FitPro</span>
      </Link>
      <RegisterForm />
    </div>
  )
}
