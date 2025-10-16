import { Card } from '@/app/ui/dashboard/cards';
import ScoreChart from '@/app/ui/dashboard/dashboard-scores-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
import { fetchHighScore, fetchScoreTotal } from '@/app/services/dashboard/dashboard.score.service';
import { Suspense } from 'react';
import { RevenueChartSkeleton,LatestInvoicesSkeleton, } from '@/app/ui/skeletons';
import Link from 'next/link';

export default async function Page() {
 // const revenue = await fetchScoreTotal();
  //const latestInvoices = await fetchHighScore();
//  const {
//    numberOfInvoices,
//    numberOfCustomers,
//    totalPaidInvoices,
 ////   totalPendingInvoices,
 // } = await fetchCardData();
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-1xl`}>
        Dashboard - Visão Geral
      </h1>
      <Link
          href="/dashboard/app"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
          title='teste'>
          <b>  DashBoard  App!</b>
          </Link>
          <Link
          href="/dashboard/upgrade"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
          title='teste'>
          <b>  DashBoard  Upgrade!</b>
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
          <b>  DashBoard  Additional!</b>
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
       <Card title="Score Total" value="7710" type="invoices" />
       <Card title="Total Pedidos Favelas" value="154" type="collected" />
         <Card
          title="Pedidos Analizados"
          value="634"
          type="collected"
        /> 

      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <Suspense fallback={<RevenueChartSkeleton />}>
          <ScoreChart />
        </Suspense>
        <Suspense fallback={<LatestInvoicesSkeleton />}>
          <LatestInvoices />
        </Suspense>
      
      </div>
      
    </main>
  );
}