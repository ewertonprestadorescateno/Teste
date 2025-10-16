'use client';

export default function SelectedAge() {
 
  return (
    <div className="relative flex flex-1 flex-shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <select id='age' name='age'>
      <option value={0}>Selecione a Idade  </option>
      <option value={20}>Faixa 20 +</option>
      <option value={30}>Faixa 30 +</option>
      <option value={40}>Faixa 40 +</option>
      <option value={50}>Faixa 50 +</option>
      <option value={60}>Faixa 60 +</option>
      <option value={70}>Faixa 70 +</option>
      <option value={80}>Faixa 80 +</option>      
      </select>
   </div>
  );  
}
