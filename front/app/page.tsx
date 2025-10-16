import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/app/services/orders/actions';

export default async function Page() {
  // Verificar se o usuário já está autenticado
  const authenticated = await isAuthenticated();
  
  // Se autenticado, redirecionar para o dashboard
  if (authenticated) {
    redirect('/dashboard/orders');
  }

  return (
    <main className="flex min-h-screen flex-col p-4 "  >    
       <div className="flex justify-center flex-col m-auto h-screen">
        <Image
        src="/novo_ia.png"
        width={450}
        height={300}
        className="hidden md:block"
        alt="Screenshots of the dashboard project showing desktop version"/>
        
      
       <Link
            href="/login"
            className="flex items-center gap-5 self-start rounded-lg bg-blue-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-400 md:text-base">
            <span>Log in</span> <ArrowRightIcon className="w-5 md:w-6" />
          </Link>
      
       <div>
        
       </div>
       </div>
    </main>
  );
}
