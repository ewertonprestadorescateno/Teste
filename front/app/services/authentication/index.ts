'use cliente'

import axios from "axios";
import { getApiUrl, API_CONFIG } from '../config';

export const usersServices = () => {

    const getList = async (
        page: number,
        limit: number = 10,
        filter: any = {}
      ): Promise<any> => {
        return axios.get(
          `/idp/users?${
            filter?.search ? `search=${filter?.search}&` : ""
          }page=${page}&limit=${limit}`
        );
      };

      
    const authUser = async(username:string, password:string) =>
            await axios.post(getApiUrl(API_CONFIG.ENDPOINTS.AUTH.LOGIN), {
          username,
          password,
        })


        const fetchProfile = async (token:any) => {
         
          const response =  await axios.post(
              getApiUrl(API_CONFIG.ENDPOINTS.AUTH.PROFILE),
              {},
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }           
            );
//            console.log(response.data.username)
            localStorage.setItem('username', response.data.username);
          //  localStorage.setItem('usename',teste.data.username)
     }
        return{authUser,fetchProfile}  
}


    