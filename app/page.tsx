import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">Portal de Inscrição - ZeroShot</h1>
      <div className="flex space-x-4">
        <Link href="/login">
          <Button>Login</Button>
        </Link>
        <Link href="/cadastro">
          <Button variant="outline">Cadastro</Button>
        </Link>
      </div>
    </main>
  )
}

