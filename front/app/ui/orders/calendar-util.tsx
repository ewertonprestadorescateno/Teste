
import * as React from 'react';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFnsV3';

export default function MaterialUICalendar() {
  const valor: any =null; 
  
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DatePicker
        label="Pesquisa datas anteriores!"        
        value={valor}
        name='cal'
        format='yyyy-MM-dd'       
        
      slotProps={{ textField: { InputProps: { color: 'primary' } } }}  
      
      />
    </LocalizationProvider>

);
}