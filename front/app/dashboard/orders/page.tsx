import { Suspense } from 'react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
import Table from '@/app/ui/orders/table';
import { lusitana } from '@/app/ui/fonts';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import {fetchInvoicesPages, fetchFilteredInvoices } from '@/app/services/orders/order.system.service';
import Pagination from '@/app/ui/orders/pagination';
import { getCities, getStates } from '@/app/services/orders/actions';
import SelectedAll from '@/app/ui/components/selected-components/selected.all';
import { usersServices } from '@/app/services/authentication';

export default async function Page({
  searchParams,
}: {
  searchParams?: {
    query?: string;
    page?: string;
    queryform?: FormData;    
  };
}) {

//  const response = await usersServices().fetchProfile()

  const allcities = await getCities()
  const allStates = await getStates()
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;   

//  const pag = await fetchInvoicesPages(query);  
const pag = await fetchFilteredInvoices(query,currentPage);

  let res:Array<any> = JSON.parse(JSON.stringify(pag))   
  
  let totalPages = Math.ceil(Number(res.length) /10) 
  
  if(totalPages == 0){
    totalPages = 300
  }  

  return (
      <div className="items-center">
 
      <SelectedAll citiesBack={allcities} statesBack={allStates} />    
     <br></br>
    <div className="mt-4 flex items-center justify-between gap-4 md:mt-8">
   
    </div>   
      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
     {  
      <Pagination totalPages={totalPages} />}
      </div>      
    </div>  
    
  );
}
