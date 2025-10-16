
'use server';
import axios from 'axios';
import { unstable_noStore as noStore } from 'next/cache';
import { getApiUrl, API_CONFIG } from '../config';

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
  
  // Fetch paginated invoices for AnalyseBB (type "B")
  export async function fetchFilteredInvoicesBB(query: string, currentPage: number) {
    noStore();
    try {
      const data = axios
        .get(
          `http://localhost:3001/scoresystems/pagination?name=${query}&page=${currentPage}&type=${"B"}`,
        )
        .then((response: any) => {
          const score = response.data.map((invoice: {
            total: string;
            status: string;
            mci: string;
            cartao: string;
            numerocartao: string;
            dataemissao: string;
          }) => ({
            ...invoice,
          }));
          return score;
        });
      return data;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to fetch the latest invoices (BB).');
    }
  }

  // Fetch paginated invoices for Auto (type "A")
  export async function fetchFilteredInvoicesAuto(query: string, currentPage: number) {
    noStore();
    try {
      const data = axios
        .get(
          `http://localhost:3001/scoresystems/pagination?name=${query}&page=${currentPage}&type=${"A"}`,
        )
        .then((response: any) => {
          const score = response.data.map((invoice: {
            total: string;
            status: string;
            mci: string;
            cartao: string;
            numerocartao: string;
            dataemissao: string;
          }) => ({
            ...invoice,
          }));
          return score;
        });
      return data;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to fetch the latest invoices (Auto).');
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
  
  // Fetch non-paginated invoices count/list for AnalyseBB (type "B")
  export async function fetchInvoicesAnalyseBB(query: string) {
    noStore();
    try {
      const data = axios
        .get(`http://localhost:3001/scoresystems/systems?name=${query}&type=${"B"}`)
        .then((response: any) => {
          const score = response.data.map((invoice: {
            total: string;
            status: string;
            mci: string;
            cartao: string;
            numerocartao: string;
            dataemissao: string;
          }) => ({
            ...invoice,
          }));
          return score;
        });
      return data;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to fetch total number of invoices (BB).');
    }
  }
  
  // Fetch non-paginated invoices count/list for Auto (type "A")
  export async function fetchInvoicesPagesAuto(query: string) {
    noStore();
    try {
      const data = axios
        .get(`http://localhost:3001/scoresystems/systems?name=${query}&type=${"A"}`)
        .then((response: any) => {
          const score = response.data.map((invoice: {
            total: string;
            status: string;
            mci: string;
            cartao: string;
            numerocartao: string;
            dataemissao: string;
          }) => ({
            ...invoice,
          }));
          return score;
        });
      return data;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to fetch total number of invoices (Auto).');
    }
  }
  
  // Fetch non-paginated invoices count/list for Users (type "U")
  export async function fetchInvoicesPagesUser(query: string) {
    noStore();
    try {
      const data = axios
        .get(`http://localhost:3001/scoresystems/systems?name=${query}&type=${"U"}`)
        .then((response: any) => {
          const score = response.data.map((invoice: {
            total: string;
            status: string;
            mci: string;
            cartao: string;
            numerocartao: string;
            dataemissao: string;
          }) => ({
            ...invoice,
          }));
          return score;
        });
      return data;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to fetch total number of invoices (User).');
    }
  }

  // Fetch paginated invoices for Users (type "U")
  export async function fetchFilteredInvoicesUser(query: string, currentPage: number) {
    noStore();
    try {
      const data = axios
        .get(
          `http://localhost:3001/scoresystems/pagination?name=${query}&page=${currentPage}&type=${"U"}`,
        )
        .then((response: any) => {
          const score = response.data.map((invoice: {
            total: string;
            status: string;
            mci: string;
            cartao: string;
            numerocartao: string;
            dataemissao: string;
          }) => ({
            ...invoice,
          }));
          return score;
        });
      return data;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to fetch the latest invoices (User).');
    }
  }

  // Geo: fetch list by query (no pagination on server, client paginates)
  export async function fetchGeoLocalization(query: string) {
    noStore();
    try {
      const data = axios
        .get(`http://localhost:3001/scoresystems/geolocation?name=${query}`)
        .then((response: any) => {
          const locations = response.data.map((item: {
            id: string;
            cep: string;
            municipio: string;
            bairro: string;
            estado: string;
            nome: string;
            google: string;
          }) => ({
            ...item,
          }));
          return locations;
        });
      return data;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to fetch geo localization data.');
    }
  }

  // Geo: compute total pages from fetched list (client-side pagination, 10 per page)
  export async function fetchFilteredGeo(query: string, currentPage: number) {
    noStore();
    try {
      const all = await fetchGeoLocalization(query);
      const totalPages = Math.ceil(Number(all?.length || 0) / 10);
      return totalPages;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to compute geo pagination.');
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

  // Fetch list of scores/customers for the create form
  export async function fetchScore() {
    noStore();
    try {
      const data = axios
        .get(`http://localhost:3001/scoresystems/systems?name=`)
        .then((response: any) => {
          const score = response.data.map((invoice: {
            id: string;
            cartao: string;
            numerocartao: string;
            total: string;
            status: string;
            mci: string;
            dataemissao: string;
          }) => ({
            ...invoice,
          }));
          return score;
        });
      return data;
    } catch (error) {
      console.error('Database Error:', error);
      throw new Error('Failed to fetch scores for create form.');
    }
  }

  // Auth: delegate to authentication service
  export async function fetchAutorize(username: string, password: string) {
    try {
      const response = await axios.post(getApiUrl(API_CONFIG.ENDPOINTS.AUTH.LOGIN), {
        username,
        password,
      });
      return response.data;
    } catch (error) {
      console.error('Auth Error:', error);
      throw new Error('Failed to authorize user.');
    }
  }
