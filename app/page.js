import { redirect } from 'next/navigation';

/**
 * Página principal - redirige al dashboard
 */
export default function Home() {
  redirect('/dashboard');
}
