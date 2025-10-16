import { ArrowPathIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { lusitana } from '@/app/ui/fonts';
import { fetchHighScore, fetchHighScoreApp } from '@/app/services/dashboard/dashboard.score.service';

export default async function LatestInvoicesApp() {
  const latestInvoices = await fetchHighScoreApp();

  return (
    <div className="flex w-full flex-col md:col-span-4">
      <h2 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Pedidos Com Maior Score
      </h2>
      <div className="flex grow flex-col justify-between rounded-xl bg-gray-50 p-4">
        {/* NOTE: comment in this code when you get to this point in the course */}

         <div className="bg-white px-6">
          {latestInvoices.map((invoice:any, i:any) => {
            return (
              <div
                key={invoice.id}
                className={clsx(
                  'flex flex-row items-center justify-between py-4',
                  {
                    'border-t': i !== 0,
                  },
                )}
              >

                <div className="flex items-center">                 
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold md:text-base">
                      {"Conta"}
                    </p>
                    <p className="hidden text-sm text-gray-500 sm:block">
                      {invoice.numerocartao}
                    </p>
                  </div>
                </div> 


                <div className="flex items-center">                 
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold md:text-base">
                      {"Cartao"}
                    </p>
                    <p className="hidden text-sm text-gray-500 sm:block">
                      {"***" + invoice.cartao.substring(4,9) + "***"}
                    </p>
                  </div>
                </div> 

                <div className="flex items-center">                 
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold md:text-base">
                      {"Total Score"}
                    </p>
                    <p className="hidden text-sm text-gray-500 sm:block">
                      {invoice.total}
                    </p>
                  </div>
                </div> 




              </div>
            );
          })}
        </div> 
        <div className="flex items-center pb-2 pt-6">
          <ArrowPathIcon className="h-5 w-5 text-gray-500" />
          <h3 className="ml-2 text-sm text-gray-500 ">Updated just now</h3>
        </div>
      </div>
    </div>
  );
}
