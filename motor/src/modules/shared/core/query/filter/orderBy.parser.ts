//import { OrderByField, OrderDirection } from "@cateno/gateway_base_contract";

export interface OrderByObject {
//  [field: string]: OrderDirection | OrderByObject;
}
/*
export const orderbyParser = (
  fields: OrderByField<string>[] | null | undefined
): OrderByObject => {
  if (!fields || !fields.length) {
    return null;
  }

  const result = {};

  for (const f of fields) {
    const parts = f.field.split(".");
    let currentObject = result;
    for (let i = 0; i < parts.length - 1; ++i) {
      const currentField = parts[i];
      if (!(currentField in currentObject)) currentObject[currentField] = {};
      currentObject = currentObject[currentField];
    }

    currentObject[parts[parts.length - 1]] = f.direction;
  }

  return result as OrderByObject;
  
};
*/
