
'use client'
import { lusitana } from '@/app/ui/fonts';
import { ArrowRightIcon, AtSymbolIcon,} from '@heroicons/react/24/outline';
import { Button } from '../button';
import { usersServices } from '@/app/services/authentication';
import { redirect } from 'next/navigation';
import { auth } from '@/app/services/orders/actions';
import { useSearchParams } from 'next/navigation';

export default function LoginForm() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/dashboard/orders';
       
const createAccount = async (formData: FormData) => {
    let user = formData.get("name");
    let pws = formData.get("password")

    auth(user,pws, redirectTo) 

    }
  
  
 
  return (
    <form action={createAccount} >
     
        <h1 className={`${lusitana.className} mb-3 text-2xl`}>
          Login na Catia!
        </h1>         
            <label
              className="mb-3 mt-5 block text-xs font-medium text-gray-900"
              htmlFor="name"
            >
              Email
            </label>
           
              <input
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                id="name"
                type="text"
                name="name"
                placeholder="Enter your email address"                
              />
              <AtSymbolIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />           
   
            <label
              className="mb-3 mt-5 block text-xs font-medium text-gray-900"
              htmlFor="password"
            >
              Password
            </label>
           
              <input
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                id="password"
                type="password"
                name="password"
                placeholder="Enter password"                
              
                minLength={6}
              />
              
              
              <Button className="mt-4 w-full" type='submit'>
          Log in <ArrowRightIcon className="ml-auto h-5 w-5 text-gray-50" />
        </Button>
    </form>
  );
}



