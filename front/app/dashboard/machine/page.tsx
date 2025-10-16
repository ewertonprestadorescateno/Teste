import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

import Image from 'next/image';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-4 "  >    
       <div className="flex justify-center flex-col m-auto h-screen">
        <Image
        src="/novo_ia.png"
        width={450}
        height={300}
        className="hidden md:block"
        alt="Screenshots of the dashboard project showing desktop version"/>      
      
     
       <div>
        
       </div>
       </div>
    </main>
  );
}
