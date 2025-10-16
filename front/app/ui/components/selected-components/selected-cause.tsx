
export default function SelectedCause() {

  
  return (
    <div className="relative flex flex-1 flex-shrink-0">
    <label htmlFor="search" className="sr-only">
      Search
    </label>
    <select id="cause" name="cause">
    <option value={0}>Motivo do Pedido</option>     
    <option value="Geracao de Conta                           ">Geracao de Conta</option> 
    <option value="GERA REGISTRO CONTESTAÇAO ONLINE           ">CONTESTAÇAO ONLINE</option>
    <option value="Solicitação de segunda via (APP Ourocard-E)">APP Ourocard-E</option>
    <option value="CRBB                                       ">CRBB</option>
    <option value="Segunda via do cartão a pedido do cliente  ">Segunda via do cartão a pedido do cliente</option>
    <option value="Agência                                    ">Agência</option>                          
    </select>

 </div>
);

}
