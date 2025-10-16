import { Card } from '@/app/ui/dashboard/cards';
import { lusitana } from '@/app/ui/fonts';
import { fetchHighScoreUpgrade, fetchScoreTotalUpgrade } from '@/app/services/dashboard/dashboard.score.service';
import { Suspense } from 'react';
import { RevenueChartSkeleton,LatestInvoicesSkeleton, } from '@/app/ui/skeletons';
import Link from 'next/link';
import ScoreChartUp from '@/app/ui/dashboard/dashboardUp-scores-chart';
import LatestInvoicesUp from '@/app/ui/dashboard/latest-invoicesUp';

export default async function Page() {
 
//  const {
//    numberOfInvoices,
//    numberOfCustomers,
//    totalPaidInvoices,
 ////   totalPendingInvoices,
 // } = await fetchCardData();
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-1xl`}>
        Dashboard - Upgrade
      </h1>
      <Link
          href="/dashboard/app"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
          title='teste'>
          <b>  DashBoard  App!</b>
          </Link>

          <Link
          href="/dashboard/count"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
          title='teste'>
          <b>  DashBoard  Conta Corrente!</b>
          </Link>

          <Link
          href="/dashboard/additional"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
          title='teste'>
          <b>  DashBoard  Adicional!</b>
          </Link>

          <div className="container mx-auto flex  md:px-24 md:py-10 md:flex-row flex-col items-center">
           </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* <Card title="Collected" value={totalPaidInvoices} type="collected" /> */}
        {/* <Card title="Pending" value={totalPendingInvoices} type="pending" /> */}
        {/* <Card title="Total Invoices" value={numberOfInvoices} type="invoices" /> */}
        {/* <Card
          title="Total Customers"
          value={numberOfCustomers}
          type="customers"
        /> */}

  <Card title="CEP's Mais Encontrado" value="Regiões Favelas" type="customers" /> 
       <Card title="Score Total" value="890" type="invoices" />
       <Card title="Total Pedidos Favelas" value="41" type="collected" />
         <Card
          title="Pedidos Analizados"
          value="304"
          type="collected"
        /> 

      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <Suspense fallback={<RevenueChartSkeleton />}>
          <ScoreChartUp />
        </Suspense>
        <Suspense fallback={<LatestInvoicesSkeleton />}>
          <LatestInvoicesUp />
        </Suspense>
      
      </div>
      
    </main>
  );
}