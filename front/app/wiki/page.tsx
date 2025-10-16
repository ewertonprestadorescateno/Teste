import { ArrowRightIcon } from "@heroicons/react/20/solid";
import { TvIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export default function NewPost() {
    
    return (
    <form>    
     <table>
     <Link 
     href="/dashboard">
     <span>voltar</span> <TvIcon className="w-5 md:w-6" />
     </Link>
     </table>
    <p></p>
    <table align="center">
            <label>
                <td><b>Dicionário De Scores Para Prevenção de Fraudes</b></td>
            </label>
        </table>
            <div>
        <table align="left">
               <p> 
               <div></div></p>
               <p>
               <div></div></p>
               <tr></tr>
               <tr></tr>
            <p>
                <div>
                <tr><td> - SCORE CORREIOS PEDIDO DE ENTREGA DOMICILIAR, RACIONAL:</td></tr>
                <tr><td><b> O Cep de destino está temporariamente sem entrega domiciliar, logo acontece um indicio de fraude no pedido.</b></td></tr>
                </div>
            <p>
                <div>
                <tr><td> - SCORE CORREIOS PEDIDO DE ENTREGA EM AGÊNCIA, RACIONAL:</td></tr>
                <tr><td> Não é plausivél a solicitação, o correio não possui entrega em agência neste no local</td></tr>
                </div>
                </p>
                <div>
                <tr><td> - SCORE PEDIDO POR APP, RACIONAL:</td></tr>
                <tr><td> Risco de fraude visto que a solicitação é efetuada por um App, não na agência do cliente</td></tr>
                </div>
                </p>
                <p>
                <tr><td> - SCORE PEDIDO EM REGIAO DE FAVELAS, RACIONAL:</td></tr>
                <tr><td> Diretriz correio considerando as exeperiências de furto de mercadorias.</td></tr>
                </p>
                <p>
                <tr><td> - SCORE PEDIDO EM REGIAO DE RODOVIARIAS, RACIONAL:</td></tr>
                <tr><td> Possibilidade de atuação do crime organizado, hackers, coação ao individuo.</td></tr>
                </p>
                <p>
                <tr><td> - SCORE PEDIDO EM REGIAO DE AEROPORTOS, RACIONAL:</td></tr>
                <tr><td> Possibilidade de atuação do crime organizado, hackers, redes de comunicação abertas, Diretriz Bacen.</td></tr>
                </p>
                <p>
                <tr><td> - SCORE PEDIDO EM REGIAO DE PORTOS, RACIONAL:</td></tr>
                <tr><td> Possibilidade de atuação do crime organizado, evasão por mar facilitando a fuga.</td></tr>
                </p>
                <p>
                <tr><td> - SCORE REGIAO DE FRONTEIRA, RACIONAL:</td></tr>
                <tr><td> Possibilidade de atuação do crime organizado.</td></tr>
                </p>
                <p>
                <tr><td> - SCORE IDADE DO CLIENTE, RACIONAL:</td></tr>
                <tr><td> Idade propensa a ser influenciada para fraudes no mercado financeiro ou vitima de criminosos.</td></tr>
                </p>

        </table>     
            </div>            
            </form>    
    );
  }