//import { Modifier, WhereCondition } from "@cateno/gateway_base_contract";

const searchParserSimple = (where: any): any => {
  const result = {};
  const keys = where.f.split(".");
  let current = result;
  for (const key of keys) {
    if (!current[key]) current[key] = {};
    current = current[key];
  }

  for (const key in where) {
    if (key === "f" || key === "modifier") continue;
    current[key] = where[key];
  }

  return result;
};
/*
export const searchParser = (where: WhereCondition<string>[]): any => {
  if (!where || !where.length) {
    return {};
  }
  const result: any = {};

  const andClauses = where.filter(
    (w) => !w.modifier || w.modifier === Modifier.AND
  );

//  const orClauses = where.filter((w) => w.modifier === Modifier.OR);
 // const notClauses = where.filter((w) => w.modifier === Modifier.NOT);

  if (andClauses.length != 0) {
    result.AND = andClauses.map((c) => searchParserSimple(c));
  }

  if (orClauses.length != 0) {
    result.OR = orClauses.map((c) => searchParserSimple(c));
  }

  if (notClauses.length != 0) {
    result.NOT = notClauses.map((c) => searchParserSimple(c));
  }

  return result;
  */
//};
