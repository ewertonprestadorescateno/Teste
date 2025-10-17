
"use client"

import { CitiesBack, StatesBack } from "@/app/services/definitions";
import { filterStateCity} from "@/app/services/orders/actions";
import { ArrowRightIcon} from '@heroicons/react/24/outline';
import { Button } from '../../button';
import React, { useState, useEffect } from "react";
import SelectModality from "./selected-modality";
import SelectedAge from "./selected-age";
import SelectedCause from "./selected-cause";
import SelectedDelivery from "./selected-delivery";
import SelectedChannel from "./selected-input-channel";
import SelectedStatus from "./selected-status";
import MaterialUICalendar from "../../orders/calendar-util";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SelectedRequest from "./selected-request-channel";
import { lusitana } from "../../fonts";
import SelectedLimit from "./selected-limit-account";
import Link from "next/link";
import Search from "../../search";
import SearchForm from "../form-components/form-selected";
import SelectedType from "./selected-type-archives";


export default function SelectedAll({ statesBack,citiesBack }: { citiesBack:CitiesBack , statesBack:StatesBack[] }
) {

  const [cities, setCities] = useState(citiesBack) 
  const [username, setUsername] = useState<string>('')
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Acessar localStorage e cookies no cliente
    if (typeof window !== 'undefined') {
      // Primeiro tenta buscar do localStorage
      const storedUsername = localStorage.getItem('username')
      if (storedUsername) {
        setUsername(storedUsername)
        return
      }
      
      // Se não encontrou no localStorage, tenta buscar do cookie
      const cookies = document.cookie.split(';')
      const usernameCookie = cookies.find(cookie => cookie.trim().startsWith('username='))
      if (usernameCookie) {
        const usernameValue = usernameCookie.split('=')[1]
        if (usernameValue) {
          setUsername(decodeURIComponent(usernameValue))
          // Salva no localStorage também para futuras consultas
          localStorage.setItem('username', decodeURIComponent(usernameValue))
        }
      }
    }
  }, [])

  const handleStateChange = async (e) => {   
    const filterStatesCities =  filterStateCity(e.target.value);    
    setCities( await filterStatesCities) 
  };


   const createAccount = async (formData: FormData) => {
      let calendar = formData.get("cal");
      let state = formData.get("state");
      let city = formData.get("cit");
      let mod = formData.get("mod");
      let age = formData.get("age");
      let cause = formData.get("cause");
      let delivery = formData.get("delivery");
      let channel = formData.get("channel");
      let request = formData.get("request");
      let status = formData.get("status");
      let limit = formData.get("limit");
      let cardNumber = formData.get("cardNumber");
      let type = formData.get("type"); 
      

      if (typeof calendar === "string" && calendar.length === 0) {
        calendar = "2025-01-30"
      }  
         
      const params = new URLSearchParams(searchParams);

      const relations:any= {
          where:{
            dataemissao:calendar,
            uf:state,
            cidadeatual:city,
            descricao_modalidade:mod,
            idade:age,
            motivopedido:cause,
            entrega:delivery,
            canal_entrada: channel,
            canal_solicitacao:request,
            status:status,
            limiteconta:limit,
            cartao:cardNumber,
            tipoarquivo:type,         
        }
      }

      params.set('page', '1');

      if (formData) {
        params.set('query', encodeURI(JSON.stringify(relations)));
      } else {
        params.delete('query');
      }  
      replace(`${pathname}?${params.toString()}`);
    
    }  
 
    return (
  
      <>
          <b><h1 className={`${lusitana.className} text-2xl`}>
          Solicitação de Segunda Via de Cartão.</h1></b>
          <br/>
          <b> <h1 className={`${lusitana.className} text-1xl`}>
          Bem vindo {username || 'Usuário'}!</h1></b>
          <div className="flex gap-4"> 
            <form action={createAccount}>              
            <br/>
              <SearchForm />
              <div className="mt-4 flex items-center justify-between gap-4 md:mt-8">
                <MaterialUICalendar />
              </div>
              
              <div className="mt-4 flex items-center justify-between gap-4 md:mt-8">
                <b> <h1 className={`${lusitana.className} text-1xl`}>Pesquisa por Região:</h1></b>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 md:mt-8">
                <select
                  onChange={handleStateChange}
                  id="state" name="state">
                  <option value={0} label="Todos Estados"></option>
                  {statesBack.map((elem) => {
                    return (
                      <option key={elem.uf} value={elem.uf}>
                        {elem.uf}
                      </option>
                    );
                  })}

                </select>

                <select id="cit" name="cit">
                  <option value={0} label="Todas Cidades"></option>
                  {cities.map((city) => {
                    return (
                      <option key={city.cidadeatual} value={city.cidadeatual}>
                        {city.cidadeatual}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 md:mt-8">
                <b> <h1 className={`${lusitana.className} text-1xl`}>Pesquisa por Pârametros:</h1></b>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 md:mt-8">
                <SelectModality />
                <SelectedDelivery />
                <SelectedCause />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 md:mt-8">
                <SelectedChannel />
                <SelectedStatus />
                <SelectedRequest />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 md:mt-8">
                <SelectedAge />
                <SelectedLimit />
                <SelectedType />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 md:mt-8">
                <Button type='submit'>
                  Pesquisar <ArrowRightIcon className="ml-auto h-5 w-5 text-gray-50" />
                </Button>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 md:mt-8">
                <Link
                  href="/dashboard/orders">
                  <b> VISÃO IA </b><ArrowRightIcon className="ml-auto h-5 w-5 text-gray-50" />
                </Link>
              </div>
            </form>
        
        </div></>
    
  );
}
