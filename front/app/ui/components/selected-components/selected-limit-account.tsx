'use client';

export default function SelectedLimit() {
 
  return (
    <div className="relative flex flex-1 flex-shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <select id='limit' name='limit'>
      <option value={0}>Selecione o limite:  </option>
      <option value={100000}>R$ 100.001,00 + </option>
      <option value={70000}>Limite R$70.001,00 até R$100.000,00</option>
      <option value={50000}>Limite R$50.001,00 até R$70.000,00 </option>
      <option value={30000}>Limite R$30.001,00 até R$50.000,00 +</option>
      <option value={10000}>Limite R$10.001,00 até R$30.000,00 +</option>
      <option value={5000}>Limite R$5.001,00 até R$10.000,00 +</option>
      <option value={1}>Limite R$0 até R$5.000,00</option>            
      </select>
   </div>
  );  
}
