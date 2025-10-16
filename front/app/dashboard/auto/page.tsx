import Pagination from '@/app/ui/orders/pagination';
import Search from '@/app/ui/search';
import Table from '@/app/ui/auto/table';
import { CreateInvoice } from '@/app/ui/orders/buttons';
import { fetchInvoicesPagesAuto } from '@/app/services/orders/order.system.service';


import { lusitana } from '@/app/ui/fonts';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';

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
  const pagAuto = await fetchInvoicesPagesAuto(query);

  let resAuto:Array<any> = JSON.parse(JSON.stringify(pagAuto))
  

  let totalPages:number =  Math.ceil(Number(resAuto.length)/10)

  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Score de Pedidos</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
       <Search placeholder="Procurar cartão" />
        <CreateInvoice />
      </div>
       <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
         <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}