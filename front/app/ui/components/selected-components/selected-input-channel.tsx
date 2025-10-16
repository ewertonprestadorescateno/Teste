
export default function SelectedChannel() {

  
  
  return (
    <div className="relative flex flex-1 flex-shrink-0">
    <label htmlFor="search" className="sr-only">
      Search
    </label>
    <select id="channel" name="channel">
    <option value={0}>Canal de Entrada  </option>
    <option value="MOBILE ">MOBILE</option>
    <option value="PLATAFORMA BB">PLATAFORMA BB</option>
    <option value="SISBB ">SISBB</option>    
      
    </select>

 </div>
);

}
