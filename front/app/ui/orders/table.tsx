import { UpdateInvoice, DeleteInvoice } from '@/app/ui/orders/buttons';
import moment from 'moment';
import { fetchFilteredInvoices } from '@/app/services/orders/order.system.service'; 
import { formatCurrency } from '@/app/services/utils';




export default async function InvoicesTable({ 
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
 // const checkout = typeof window !== 'undefined' ? localStorage.getItem('username') : null
 
  const invoices = await fetchFilteredInvoices(query, currentPage);
   
    return (
    <>  
   
         <table className="hidden min-w-full text-gray-1200 md:table">
            <thead className="rounded-lg text-left text-sm font-normal">                              
              <tr>
                 <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                Cartão
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                 MCI
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                 Conta Cartão
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Data Emissao
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Data Processamento
                </th>  
                <th scope="col" className="px-3 py-5 font-medium">
                Idade
                </th> 
                <th scope="col" className="px-3 py-5 font-medium">
                Limite C.C
                </th> 
                <th scope="col" className="px-3 py-5 font-medium">
                Cep
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Cep Anterior 
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Cidade Atual 
                </th> 
                <th scope="col" className="px-3 py-5 font-medium">
                Cidade Anterior 
                </th> 
                <th scope="col" className="px-3 py-5 font-medium">
                Bairro 
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Logradouro 
                </th> 
                <th scope="col" className="px-3 py-5 font-medium">
                UF 
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                UF Anterio
                </th> 
                <th scope="col" className="px-3 py-5 font-medium">
                Modalidade
                </th>  
                <th scope="col" className="px-3 py-5 font-medium">
                Motivo Pedido
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Tipo de Entrega
                </th>  
                <th scope="col" className="px-3 py-5 font-medium">
                Canal Entrada
                </th>  
                <th scope="col" className="px-3 py-5 font-medium">
                Canal Solicitação
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Mudança de Endereço
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                Tipo Arquivo
                </th>   
                            
                <th scope="col" className="px-3 py-5 font-medium">
                Status do Pedido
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
                <input type='hidden' value={invoice.canal_entrada}></input>
                <input type='hidden' value={invoice.entrega}></input>           
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.cartao}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.mci}
                  </td>
                   <td className="whitespace-nowrap px-3 py-3">
                    {invoice.nrcontacartao}
                  </td>   
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.dataemissao}
                  </td>               
                  <td className="whitespace-nowrap px-3 py-3">
                    {moment(invoice.dtprocessamento).format('DD/MM/YYYY')}
                  </td> 
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.idade}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {formatCurrency(invoice.limiteconta)}
                  </td> 
                  <td className="whitespace-nowrap px-3 py-3">
                    {invoice.cep.replace(/\D/g, '')
                    .replace(/(\d{5})(\d)/, '$1-$2')
                    .replace(/(-\d{3})\d+?$/, '$1')}
                  </td> 
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.cepanterior=== null? "XXXXX-XXX": invoice.cepanterior.replace(/\D/g, '')
                    .replace(/(\d{5})(\d)/, '$1-$2')
                    .replace(/(-\d{3})\d+?$/, '$1')}
                  </td> 
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.cidadeatual}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.cidadeanterior}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.bairro}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.logradouro}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.uf}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.uf_anterior}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.descricao_modalidade}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.motivopedido}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.entrega}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.canal_entrada}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.canal_solicitacao}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.alteracao_endereco_emissao_plastico + " Dia(s)"} 
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                  {invoice.tipoarquivo} 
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
        </>    
  );
}
