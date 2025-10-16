


import { fetchGeoLocalization } from '@/app/services/orders/order.system.service'; 


export default async function FetchGeo({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const invoices = await fetchGeoLocalization(query);
  
 
  return (
    <div className="mt-6 flow-root">
      <div className="inline-block min-w-full align-middle">
        <div className="rounded-lg bg-gray-50 p-2 md:pt-0">
          <div className="md:hidden">
          <div className="icon" title="Visa">
          
        </div>
            {invoices?.map((invoice:any) => (
              <div
                key={invoice.id}
                className="mb-2 w-full rounded-md bg-white p-4"
              >
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="mb-2 flex items-center">
                          
                 <p>{invoice.cep}</p>
                </div>
                    <p className="text-sm text-gray-500">{invoice.municipio}</p>
                </div>
                 
                </div>
                <div className="flex w-full items-center justify-between pt-4">
                  <div>
                    <p className="text-xl font-medium">
                      {invoice.bairro}
                    </p>
                    <div>
                    <p>{invoice.estado}</p>
                    </div>
                    <div>
                    <p>{invoice.nome.substring(0,25)}</p>
                    </div>
                    <div>
                    <p>{invoice.google}</p>
                    </div>
                    
                  </div>
                
                </div>
              </div>
            ))}
          </div>
          <table className="hidden min-w-full text-gray-1200 md:table">
            <thead className="rounded-lg text-left text-sm font-normal">
              <tr>
             
                <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                  CEP
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                 Municipio
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Bairro
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Estado
                </th>
                <th scope="col" className="px-3 py-3 font-medium">
                Nome Popular
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Google
                </th>               
               
              </tr>
            </thead>
            <tbody className="bg-white">
              {invoices?.map((invoice:any) => (
                <tr
                  key={invoice.id}
                  className="w-full border-b py-3 text-sm last-of-type:border-none [&:first-child>td:first-child]:rounded-tl-lg [&:first-child>td:last-child]:rounded-tr-lg [&:last-child>td:first-child]:rounded-bl-lg [&:last-child>td:last-child]:rounded-br-lg"
                >
                  
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.cep}
                  </td> 
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.municipio}
                  </td>                  
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.bairro.substring(0,30)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.estado}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.nome.substring(0,30)}
                  </td>

                  <td className="whitespace-nowrap px-3 py-3">
                  <a target="_blank" href={invoice.google} rel="noopener noreferrer">{invoice.google} </a>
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
