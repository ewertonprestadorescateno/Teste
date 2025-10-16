import { Card } from '@/app/ui/dashboard/cards';
import { lusitana } from '@/app/ui/fonts';
import { fetchHighScoreAdditional, fetchScoreTotalAdditional } from '@/app/services/dashboard/dashboard.score.service';
import { Suspense } from 'react';
import { RevenueChartSkeleton,LatestInvoicesSkeleton, } from '@/app/ui/skeletons';
import Link from 'next/link';
import ScoreChartApp from '@/app/ui/dashboard/dashboardApp-scores-chart';
import LatestInvoicesApp from '@/app/ui/dashboard/latest-invoicesApp';
import ScoreChartAdd from '@/app/ui/dashboard/dashboardAdd-scores-chart';
import LatestInvoicesAdd from '@/app/ui/dashboard/latest-invoicesAdd';

export default async function Page() {
  const revenue = await fetchScoreTotalAdditional();
  const latestInvoices = await fetchHighScoreAdditional();

  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-1xl`}>
        Dashboard - Adicional
      </h1>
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
          href="/dashboard/app"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
          title='add'>
          <b>  DashBoard  App!</b>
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
       <Card title="Score Total" value="1320" type="invoices" />
       <Card title="Total Pedidos Favelas" value="51" type="collected" />
         <Card
          title="Pedidos Analizados"
          value="292"
          type="collected"
        /> 

      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <Suspense fallback={<RevenueChartSkeleton />}>
          <ScoreChartAdd />
        </Suspense>
        <Suspense fallback={<LatestInvoicesSkeleton />}>
          <LatestInvoicesAdd />
        </Suspense>
      
      </div>
      
    </main>
  );
}