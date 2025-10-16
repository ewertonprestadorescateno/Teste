
'use server';
import axios from 'axios';
import { unstable_noStore as noStore } from 'next/cache';

export async function fetchFilteredInvoices(query, currentPage:number) {
    noStore();

    try {
      
    const data = 
     axios.get(`http://localhost:3001/scoresystems/pagination?name=${query}&page=${currentPage}&type=${"S"}`)
        .then((response: any) => {
          const score = response.data.map((invoice: { total: string; status:string, mci:string, 
            cartao:string, numerocartao:string, dataemissao: string; }) => ({
            ...invoice,
          }));

          return score;
        })   
  
      return data;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to fetch the latest invoices.');
    }
  } 
    export async function fetchInvoicesPages(query: string) {
    noStore()

    try {
      const data = axios.get(`http://localhost:3001/scoresystems/systems?name=${query}`)
        .then((response: any) => {
          
          const score = response.data.map((invoice: {
            total: string; status: string; mci: string;
            cartao: string; numerocartao: string; dataemissao: string;
          }) => ({
            ...invoice,
          }));
           return score;

        })       

      return data;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to fetch total number of invoices.');
    }
  } 

  export async function fetchCustomers(id:string) {
    try {
      const data = axios.get(`http://localhost:3001/scoresystems/updategetscore/${id}`)
        .then((response: any) => {
          const score = response.data.map((invoice: {
            total: string; status: string; mci: string;
            cartao: string; numerocartao: string; dataemissao: string;
          }) => ({
            ...invoice,
          }));
          return score;
        })   
      return data;
    } catch (err) {
      console.error('Database Error:', err);
      throw new Error('Failed to fetch all customers.');
    }
  }
