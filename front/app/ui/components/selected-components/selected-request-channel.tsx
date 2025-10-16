'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';


export default function SelectedRequest() {

  

  return (
    <div className="relative flex flex-1 flex-shrink-0">
    <label htmlFor="search" className="sr-only">
      Search
    </label>
    <select id='request' name='request'>
    <option value={0}>Canal de Solicitação  </option>
    <option value="Geracao de Conta                           ">Geracao de Conta</option>
    <option value="Segunda via do cartão a pedido do cliente  ">Segunda via do cartão a pedido do cliente</option>
    <option value="CRBB                                       ">CRBB</option>
    <option value="GERA REGISTRO CONTESTAÇAO ONLINE           ">GERA REGISTRO CONTESTAÇAO ONLINE</option>
    <option value="Agência                                    ">Agência</option>
    <option value="Solicitação de segunda via (APP Ourocard-E)">Solicitação de segunda via (APP Ourocard-E)</option>
    </select>

 </div>
);
}
