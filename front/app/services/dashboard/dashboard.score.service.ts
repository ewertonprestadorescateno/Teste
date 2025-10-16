import axios from 'axios';
import { unstable_noStore as noStore } from 'next/cache';

export async function fetchScoreTotal() {
    noStore();
      try {
        const data = axios.get('http://localhost:3001/scoresystems/totalscore')
        .then((response: any) => {            
          const scoreTotal  = response.data.map((score: { total: string, cartao: string, 
            numerocartao:string, status:string; }) => ({
            ...score,
          }));
          return scoreTotal;
          })           
        
        return data;
      } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch the latest invoices.');
      }
  }

  export async function fetchHighScore() {
    noStore();
    try {
      const data = axios.get('http://localhost:3001/scoresystems/highscore')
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
  export async function fetchHighScoreApp() {
    noStore();
    try {
      const data = axios.get('http://localhost:3001/motorsacitivities/dashapp')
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


  export async function fetchScoreTotalApp() {
    noStore();
      try {
        const data = axios.get('http://localhost:3001/motorsacitivities/dashapp')
        .then((response: any) => {            
          const scoreTotal  = response.data.map((score: { total: string, cartao: string, 
            numerocartao:string, status:string; }) => ({
            ...score,
          }));
          return scoreTotal;
          })           
        
        return data;
      } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch the latest invoices.');
      }
  }

  export async function fetchHighScoreUpgrade() {
    noStore();
    try {
      const data = axios.get('http://localhost:3001/motorsacitivities/dashupgrade')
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


  export async function fetchScoreTotalUpgrade() {
    noStore();
      try {
        const data = axios.get('http://localhost:3001/motorsacitivities/dashupgrade')
        .then((response: any) => {            
          const scoreTotal  = response.data.map((score: { total: string, cartao: string, 
            numerocartao:string, status:string; }) => ({
            ...score,
          }));
          return scoreTotal;
          })           
        
        return data;
      } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch the latest invoices.');
      }
  }

  export async function fetchHighScoreCount() {
    noStore();
    try {
      const data = axios.get('http://localhost:3001/motorsacitivities/invoicebankaccount')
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

  export async function fetchScoreTotalCount() {
    noStore();
      try {
        const data = axios.get('http://localhost:3001/motorsacitivities/invoicebankaccount')
        .then((response: any) => {            
          const scoreTotal  = response.data.map((score: { total: string, cartao: string, 
            numerocartao:string, status:string; }) => ({
            ...score,
          }));
          return scoreTotal;
          })           
        
        return data;
      } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch the latest invoices.');
      }
  }


  export async function fetchHighScoreAdditional() {
    noStore();
    try {
      const data = axios.get('http://localhost:3001/motorsacitivities/invoiceinclude')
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

  export async function fetchScoreTotalAdditional() {
    noStore();
      try {
        const data = axios.get('http://localhost:3001/motorsacitivities/invoiceinclude')
        .then((response: any) => {            
          const scoreTotal  = response.data.map((score: { total: string, cartao: string, 
            numerocartao:string, status:string; }) => ({
            ...score,
          }));
          return scoreTotal;
          })           
        
        return data;
      } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch the latest invoices.');
      }
  }
  
  



