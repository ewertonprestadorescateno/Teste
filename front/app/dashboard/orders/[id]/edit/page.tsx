import Form from '@/app/ui/orders/edit-form';
import Breadcrumbs from '@/app/ui/orders/breadcrumbs';
import { fetchCustomers } from '@/app/services/orders/order.system.service';
 
export default async function Page({ params }: { params: { id: string } }) {
    const id = params.id;
    const customers:any = await fetchCustomers(id)
    
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Painel Segunda Via', href: '/dashboard/orders' },
          {
            label: 'Análise do Usuário',
            href: `/dashboard/orders/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form customers={customers} />
    </main>
  );
}