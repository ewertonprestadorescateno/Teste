import { deepen } from "../objectHelpers/deepen";
import { truefyEmpty } from "../objectHelpers/truefyEmpty";

const addIncludeToNested = (object: Record<string, any>) => {
  return Object.keys(object).reduce((previous, key) => {
    if (object[key] === true) {
      return { ...previous, [key]: object[key] };
    }

    return {
      ...previous,
      [key]: { include: addIncludeToNested(object[key]) },
    };
  }, {});
};

export const includeParser = (fields: string[] | null | undefined) => {
  if (!fields) {
    return;
  }

  const unDeeped = fields.reduce(
    (previous, current) => ({ ...previous, [current]: {} }),
    {}
  );

  const deeped = deepen(unDeeped);
  const truefied = truefyEmpty(deeped);

  return addIncludeToNested(truefied);
};
