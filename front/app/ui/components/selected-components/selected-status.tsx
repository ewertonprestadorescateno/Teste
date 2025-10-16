
export default function SelectedStatus() {

  
  return (
    <div className="relative flex flex-1 flex-shrink-0">
    <label htmlFor="search" className="sr-only">
      Search
    </label>
    <select id="status" name="status">
    <option value={0}>Status</option>
    <option value="fraude">Fraude</option>
    <option value="Possivel Fraude">Possivel Fraude</option>
    <option value="Descarte Manual">Descarte Manual</option>    
    <option value="Processado para Analise">Processado para Analise</option>
    <option value="Falso Positivo">Falso Positivo</option>
    <option value="Alerta IA">Alerta IA</option>                 
    </select>

 </div>
);

}
