'use server';

import axios from "axios";
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { CitiesBack, StatesBack } from "../definitions";
import { fetchAutorize } from "@/app/services/orders/order.system.service";
import { getApiUrl, API_CONFIG } from '../config';


export async function createInvoice(formData: FormData) {

  
    // se precisar de multiplos campos no select(verificar)
    //const rawFormData = Object.fromEntries(formData.entries())
    const rawFormData = {
        id: formData.get('id'),
        cartao: formData.get('cartao'),        
        amount: formData.get('amount'),
        status: formData.get('status'),
        pendente: formData.get('pendente'),
      };

      const validationStatusToAnalyse = async (id: string): Promise<any> =>
        axios.put(`http://localhost:3001/scoresystems/teste/${id}`, {
          fields: rawFormData,
        });      
        validationStatusToAnalyse(typeof rawFormData.id) 
        revalidatePath('/dashboard/orders'); 
        redirect('/dashboard/orders'); 
}



export async function updateInvoice(
  idOrder: string,
  formData: FormData,
) {
  
  const rawFormData = {
    id: formData.get('id'),
    cartao: formData.get('cartao'),
    mci: formData.get('mci'),
    conta: formData.get('conta'),
   // data: formData.get('data'),
    favelas: formData.get('favelas'),
    correios: formData.get('correios'),   
    aeroportos: formData.get('aeroportos'),
    portos: formData.get('portos'),
    rodoviarias: formData.get('rodoviarias'),
    fronteiras: formData.get('fronteiras'),
    atividades:formData.get('atividades'),
    idade: formData.get('idade'),
    saldo: formData.get('saldo'),
    status:formData.get('status'),
    total:formData.get('total'),
    tipo:"include",    
    alteracao_endereco_emissao_plastico:formData.get('alteracao_endereco_emissao_plastico'),
    limiteconta:Number(formData.get('limiteconta')),
    canal_solicitacao:formData.get('canal_solicitacao'),
    cepanterior:formData.get('cepanterior'),
    cep:formData.get('cep'),
    cidadeanterior:formData.get('cidadeanterior'),
    cidadeatual:formData.get('cidadeatual'),
    descricao_modalidade:formData.get('descricao_modalidade'),
    dtprocessamento:formData.get('dtprocessamento'),
    logradouro:formData.get('logradouro'),
    motivopedido:formData.get('motivopedido'),  
    uf_anterior:formData.get('uf_anterior'),
    uf:formData.get('uf'),
    dataemissao:formData.get('dataemissao'),
    canal_entrada:formData.get('canal_entrada'),
    entrega:formData.get('entrega'),
    logado:formData.get('logado')
    
  };
 
   const updateScore = async (id: string): Promise<any> =>
    axios.put(`http://localhost:3001/scoresystems/${id}`, {
      fields: rawFormData,
    });
    updateScore(typeof idOrder) 
    revalidatePath('/dashboard/orders'); 
    redirect('/dashboard/orders'); 
 
    }    
    export const deleteScore = async (id: string): Promise<any> => {
      
      return axios.get(`http://localhost:3001/scoresystems/delete/12`);
    };

   export async function filterStateCity(state: any):Promise<any> {

  const statesCities = axios.get(`http://localhost:3001/scoresystems/statecity?name=${state}`)
    .then((response: any) => {    
      const ret:CitiesBack = response.data 
       
      return ret;
    })     
    return statesCities
    }

  export async function getCities():Promise<CitiesBack> {
   
      const cities = axios.get(`http://localhost:3001/scoresystems/cities`)
        .then((response: any) => {    
          const ret:CitiesBack = response.data 
           
          return ret;
        })     
        return cities
        }

  export async function getStates():Promise<any> {
   
          const statesCities = axios.get(`http://localhost:3001/scoresystems/uf`)
            .then((response: any) => {    
              const ret = response.data 
               
              return ret;
            })     
            return statesCities
            }

            export async function getDistricts(dist:string):Promise<any> {
   
              const statesCities = axios.get(`http://localhost:3001/scoresystems/districts?name=${dist}`)
                .then((response: any) => {    
                  const ret = response.data 
                   
                  return ret;
                })     
                return statesCities
                }
  
  export async function auth(
       user: any,
      pws: any,
      redirectTo: string = '/dashboard/orders'
    ){
      try {
        const auth = await fetchAutorize(user,pws)

        if(auth && auth.accessToken){
          // Buscar perfil do usuário para obter o username
          try {
            const profileResponse = await axios.post(getApiUrl(API_CONFIG.ENDPOINTS.AUTH.PROFILE), {}, {
              headers: {
                Authorization: `Bearer ${auth.accessToken}`,
              },
            });
            
            // Salvar username em cookie também para acesso no servidor
            if (profileResponse.data.username) {
              const cookieStore = cookies()
              cookieStore.set('username', profileResponse.data.username, {
                httpOnly: false, // Permitir acesso no cliente para localStorage
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 60 * 60 * 24 * 7, // 7 dias
              })
            }
          } catch (profileError) {
            console.warn('Erro ao buscar perfil do usuário:', profileError)
          }

          // Salvar token em cookie para persistir entre sessões
          const cookieStore = cookies()
          cookieStore.set('auth-token', auth.accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 * 7, // 7 dias
          })
          
          revalidatePath(redirectTo); 
          redirect(redirectTo);   
        } else {
          return "error"
        }
      } catch (error) {
        console.error('Erro na autenticação:', error)
        return "error"
      }
}

// Função para verificar se o usuário está autenticado
export async function isAuthenticated() {
  const cookieStore = cookies()
  const token = cookieStore.get('auth-token')?.value
  return !!token
}

// Função para fazer logout
export async function logout() {
  const cookieStore = cookies()
  cookieStore.delete('auth-token')
  cookieStore.delete('username')
  revalidatePath('/login')
  redirect('/login')
}

/*
      if (user == "ewerton" && pws == "123456"){
        const auth = await fetchAutorize(user,pws)
        revalidatePath('/dashboard/orders'); 
        redirect('/dashboard/orders');   
      }else{
        return "error"
      }
       
     */      
