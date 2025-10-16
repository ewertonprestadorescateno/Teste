import { fetchAutorize } from '@/app/services/orders/order.system.service';

export default async function authForm(user:any,pws:any) {

    const auth = await fetchAutorize(user,pws)
}