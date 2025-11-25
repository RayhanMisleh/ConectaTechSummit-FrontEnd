import { LoginForm } from '@/components/auth/login-form'
import { AuthCard } from '@/components/auth/auth-card'

export default function LoginPage() {
  return (
    <main className="container flex min-h-screen items-center justify-center pt-32">
      <AuthCard
        title="Bem-vindo de volta"
        description="Acesse a sua conta para gerir inscrições e painéis do ConectaTech Summit."
      >
        <LoginForm />
      </AuthCard>
    </main>
  )
}
