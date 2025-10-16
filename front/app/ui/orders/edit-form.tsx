'use client';

import { CustomerField } from '@/app/services/definitions';
import {
  CheckIcon,
 
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { Button } from '@/app/ui/button';
import { updateInvoice } from '@/app/services/orders/actions';
import moment from 'moment';

export default function EditInvoiceForm({  
  customers,
}: {  
  customers: CustomerField[];  
}) {
  console.log(localStorage.getItem('username'))
  const updateInvoiceWithId = updateInvoice.bind(customers[0].id, customers[0].id);
  return (
    <form action={updateInvoiceWithId}>
       <input type="hidden" name="id" value={customers[0].id} />
       <input type="hidden" name="alteracao_endereco_emissao_plastico" value={customers[0].alteracao_endereco_emissao_plastico} />
       <input type="hidden" name="limiteconta" value={customers[0].limiteconta} />
       <input type="hidden" name="canal_solicitacao" value={customers[0].canal_solicitacao} />
       <input type="hidden" name="cepanterior" value={customers[0].cepanterior} />
       <input type="hidden" name="cep" value={customers[0].cep} />
       <input type="hidden" name="cidadeanterior" value={customers[0].cidadeanterior} />
       <input type="hidden" name="cidadeatual" value={customers[0].cidadeatual} />
       <input type="hidden" name="descricao_modalidade" value={customers[0].descricao_modalidade} />
       <input type="hidden" name="logradouro" value={customers[0].logradouro} />
       <input type="hidden" name="motivopedido" value={customers[0].motivopedido} />
       <input type="hidden" name="saldo" value={customers[0].saldo} />
       <input type="hidden" name="total" value={customers[0].total} />
       <input type="hidden" name="uf" value={customers[0].uf} />
       <input type="hidden" name="uf_anterior" value={customers[0].uf_anterior} />
       <input type="hidden" name="dataemissao" value={customers[0].dataemissao} />
       <input type="hidden" name="idade" value={customers[0].idade} />
       <input type="hidden" name="logado" value={localStorage.getItem('username')?.toString()} />
       


 
      <div className="rounded-md bg-gray-50 p-4 md:p-6">
        {/* Customer Name */}
        <div className="mb-4">
          <label htmlFor="customer" className="mb-2 block text-sm font-medium">
            Cartão
          </label>
          <div className="relative">
          <select
              id="id"
              name="cartao"
              className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              defaultValue=""              
            >                        
              {customers.map((customer) => (
                <option key={customer.id} value={customer.cartao}>
                  {customer.cartao}
                </option>
              ))}
           </select>
          </div>
        </div>

        {/* numerocartao */}
        <div className="mb-4">
          <label htmlFor="amount" className="mb-2 block text-sm font-medium">
          Conta Cartão
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="conta"
                name="conta"
                type="string"                
                value={customers[0].nrcontacartao}
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              
            </div>
          </div>
        </div>
        {/* MCI */}
          <div className="mb-4">
          <label htmlFor="amount" className="mb-2 block text-sm font-medium">
          MCI
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="mci"
                name="mci"
                type="string"                
                value={customers[0].mci}
                placeholder="Enter USD amount"
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              
            </div>
          </div>
        </div>

 {/* canal_entrada */}
 <div className="mb-4">
          <label htmlFor="amount" className="mb-2 block text-sm font-medium">
          Canal de Entrada
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="canal_entrada"
                name="canal_entrada"
                type="string"                
                value={customers[0].canal_entrada}                
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              />              
            </div>
          </div>
        </div>

        {/* entrega */}
        <div className="mb-4">
          <label htmlFor="amount" className="mb-2 block text-sm font-medium">
          Canal Entrega 
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="entrega"
                name="entrega"
                type="string"                
                value={customers[0].entrega}                
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              />              
            </div>
          </div>
        </div>



         {/* Data Emissao */}
         <div className="mb-4">
          <label htmlFor="amount" className="mb-2 block text-sm font-medium">
          Data Processamento 
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="dtprocessamento"
                name="data"
                type="string"                
                value={moment(customers[0].dtprocessamento).format('DD/MM/YYYY')}
               
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              
            </div>
          </div>
        </div>      
        {/* order Status */}
        <fieldset>
          <legend className="mb-2 block text-sm font-medium">
            Status da Analise 
          </legend>
          <div className="rounded-md border border-gray-200 bg-white px-[14px] py-3">
            <div className="flex gap-4">
             
              <div className="flex items-center">
                <input
                  id="fraude"
                  name="status"
                  type="radio"
                  defaultValue="fraude"
                  className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                />
                <label
                  htmlFor="fraude"
                  className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-red-500 px-3 py-1.5 text-xs font-medium text-white"
                >
                  Fraude <CheckIcon className="h-4 w-4" />
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  id="Falso Positivo"
                  name="status"
                  type="radio"
                  defaultValue="Falso Positivo"
                  className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                />
                <label
                  htmlFor="Falso Positivo"
                  className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-green-500 px-3 py-1.5 text-xs font-medium text-white"
                >
                  Falso Positivo <CheckIcon className="h-4 w-4" />
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  id="Possivel Fraude"
                  name="status"
                  type="radio"
                  defaultValue="Possivel Fraude"
                  className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                />
                <label
                  htmlFor="Possivel Fraude"
                  className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-green-500 px-3 py-1.5 text-xs font-medium text-white"
                >
                  Possivel Fraude  <CheckIcon className="h-4 w-4" />
                </label>
              </div>
            
		{/*
              <div className="flex items-center">
                <input
                  id="Alerta IA"
                  name="status"
                  type="radio"
                  defaultValue="Alerta IA"
                  className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                />
                <label
                  htmlFor="Alerta IA"
                  className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-green-500 px-3 py-1.5 text-xs font-medium text-white"
                > Alerta IA  <CheckIcon className="h-4 w-4" />
                </label>
              </div>
              

              <div className="flex items-center">
                <input
                  id="Descarte Manual"
                  name="status"
                  type="radio"
                  defaultValue="Descarte Manual"
                  className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                />
                <label
                  htmlFor="Descarte Manual"
                  className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-green-500 px-3 py-1.5 text-xs font-medium text-white"
                > Descarte Manual  <CheckIcon className="h-4 w-4" />
                </label>
              </div>
		*/}

            </div>
          </div>
        </fieldset>
      </div>
      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/dashboard/orders"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancel
        </Link>
        <Button type="submit">Atualizar</Button>
      </div>
    </form>
  );
}
