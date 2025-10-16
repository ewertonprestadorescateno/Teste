import Form from '@/app/ui/orders/create-form';
import Breadcrumbs from '@/app/ui/orders/breadcrumbs';
import { fetchScore } from '@/app/services/orders/order.system.service';
  
export default async function Page() {
  const customers = await fetchScore();
 
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Scores', href: '/dashboard/orders' },
          {
            label: 'Criar Score',
            href: '/dashboard/orders/create',
            active: true,
          },
        ]}
      />
      <Form customers={customers} />
    </main>
  );
}