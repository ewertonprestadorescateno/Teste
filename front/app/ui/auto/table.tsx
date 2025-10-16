import Image from 'next/image';
import { UpdateInvoice, DeleteInvoice } from '@/app/ui/orders/buttons';
import InvoiceStatus from '@/app/ui/orders/status';
import { fetchFilteredInvoicesAuto } from '@/app/services/orders/order.system.service'; 


export default async function InvoicesTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const invoices = await fetchFilteredInvoicesAuto(query, currentPage);
  
 
  return (
    <div className="mt-6 flow-root">
      <div className="inline-block min-w-full align-middle">
        <div className="rounded-lg bg-gray-50 p-2 md:pt-0">
          <div className="md:hidden">
          <div className="icon" title="Visa">
          <Image
            src="/images/card-brands/visa-brand.png"
            alt="Visa"
            width="40"
            height="12"
            quality={100}
          />
        </div>
            {invoices?.map((invoice:any) => (
              <div
                key={invoice.id}
                className="mb-2 w-full rounded-md bg-white p-4"
              >
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="mb-2 flex items-center">
                    <Image
            src="/images/card-brands/master-brand.png"
            alt="Visa"
            width="40"
            height="12"
            quality={100}
          />                     
                 <p>{"***"+invoice.cartao.substring(4,9)+"***"}</p>
                </div>
                    <p className="text-sm text-gray-500">{invoice.numerocartao}</p>
                </div>
                  <InvoiceStatus status={invoice.status} />
                </div>
                <div className="flex w-full items-center justify-between pt-4">
                  <div>
                    <p className="text-xl font-medium">
                      {invoice.total}
                    </p>
                    <p>{invoice.dataemissao}</p>
                  </div>
                  <div className="flex justify-end gap-2">
                    <UpdateInvoice id={invoice.id} />
                   {/* <DeleteInvoice id={invoice.id} />*/ }
                  </div>
                </div>
              </div>
            ))}
          </div>
          <table className="hidden min-w-full text-gray-1200 md:table">
            <thead className="rounded-lg text-left text-sm font-normal">
              <tr>
              <th scope="col" className="px-4 py-5 font-medium sm:pl-1">
                  Bandeira
                </th>
                <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                  Cartao
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                 Conta
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Data Emissao
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Score Favelas
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Score Correios
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Score Aeroportos
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Score Portos
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Score
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Geração
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                 Status
                </th>
                <th scope="col" className="relative py-3 pl-6 pr-3">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {invoices?.map((invoice:any) => (
                <tr
                  key={invoice.id}
                  className="w-full border-b py-3 text-sm last-of-type:border-none [&:first-child>td:first-child]:rounded-tl-lg [&:first-child>td:last-child]:rounded-tr-lg [&:last-child>td:first-child]:rounded-bl-lg [&:last-child>td:last-child]:rounded-br-lg"
                >
                  <td className="whitespace-nowrap py-3 pl-6 pr-3">
                    <div className="flex items-center gap-3">
                    <Image
            src="/images/card-brands/elo.svg"
            alt="Visa"
            width="40"
            height="12"
            quality={100}
          />                
                    </div>
                    
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {"***"+invoice.cartao.substring(4,9)+"***"}
                  </td> 
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.numerocartao}
                  </td>                  
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.dataemissao}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.regioesfavelas}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.regioescorreios}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.regioesaeroportos}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.regioesportos}
                  </td>
                  
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.total}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.parametrizado}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                   {/* <InvoiceStatus status={invoice.status} />*/}
                    {invoice.status}
                  </td>
                  <td className="whitespace-nowrap py-3 pl-6 pr-3">
                    <div className="flex justify-end gap-3">
                      <UpdateInvoice id={invoice.id} />
                     {/* <DeleteInvoice id={invoice.id} />*/}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
