import LoginAuth from '@/app/pages/login';
import LoginForm from '../ui/login/login-form';
import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/app/services/orders/actions';
 
export default async function LoginPage() {
  // Verificar se o usuário já está autenticado
  const authenticated = await isAuthenticated();
  
  // Se autenticado, redirecionar para o dashboard
  if (authenticated) {
    redirect('/dashboard/orders');
  }
 
  return (
    <main className="flex items-center justify-center md:h-screen">
      <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-32">
        
        <LoginForm />
      </div>
    </main>
  );
}