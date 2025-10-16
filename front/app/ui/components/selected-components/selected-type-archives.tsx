
export default function SelectedType() {

  
    return (
      <div className="relative flex flex-1 flex-shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <select id="type" name="type">
      <option value={0}>Tipo Arquivo</option>
      <option value="add">Adicional</option>
      <option value="app">App</option>
      <option value="include">Inclusão Conta</option>    
      <option value="upgrade">Upgrade</option>               
      </select>  
   </div>
  );
  
  }
  