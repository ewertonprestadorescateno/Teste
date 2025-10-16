import Search from '@/app/ui/search';
import Table from '@/app/ui/customers/table';
import { lusitana } from '@/app/ui/fonts';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';
import {fetchInvoicesPagesUser } from '@/app/services/orders/order.system.service';
import Pagination from '@/app/ui/orders/pagination';
 '@/app/services/orders/order.system.service';



export default async function Page({
  searchParams,
}: {
  searchParams?: {
    query?: string;
    page?: string;
  };
}) {
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const pagUser = await fetchInvoicesPagesUser(query);
  
  let resUser:Array<any> = JSON.parse(JSON.stringify(pagUser))


  let totalPages:number =  Math.ceil(Number(resUser.length)/10)


  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Score de Pedidos</h1>
      </div>
      
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
       <Search placeholder="Pesquisa por cartão, data, conta!" />
       {/**  <CreateInvoice />*/}
      </div>
      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
       {  <Pagination totalPages={totalPages} />}
      </div>
    </div>
  );
}