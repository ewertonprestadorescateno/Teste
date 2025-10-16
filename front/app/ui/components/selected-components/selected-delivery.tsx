
export default function SelectedDelivery() {

 
  return (
    <div className="relative flex flex-1 flex-shrink-0">
    <label htmlFor="search" className="sr-only">
      Search
    </label>
    <select id="delivery" name="delivery">
    <option value={0}>Tipo de Entrega</option>
    <option value="Emb. VISA/Mastercard                    ">Embossamento</option>
    <option value="Envio  para  Agencia  de relacionamento ">Agência</option>
    <option value="Envio  pelo  Correio                    ">Correio</option>
    </select>

 </div>
);

}
