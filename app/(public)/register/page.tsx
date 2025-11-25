import { RegisterForm } from '@/components/auth/register-form'
import { AuthCard } from '@/components/auth/auth-card'

export default function RegisterPage() {
  return (
    <main className="container flex min-h-screen items-center justify-center pt-32">
      <AuthCard
        title="Crie a sua conta"
        description="Registe-se para guardar eventos, gerir inscrições e receber atualizações exclusivas."
      >
        <RegisterForm />
      </AuthCard>
    </main>
  )
}
