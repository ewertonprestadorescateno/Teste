import { deepen } from "../objectHelpers/deepen";
import { truefyEmpty } from "../objectHelpers/truefyEmpty";

const addSelectToNested = (object: Record<string, any>) => {
  return Object.keys(object).reduce((previous, key) => {
    if (object[key] === true) {
      return { ...previous, [key]: object[key] };
    }

    return {
      ...previous,
      [key]: { select: addSelectToNested(object[key]) },
    };
  }, {});
};

export const selectParser = (fields: string[] | null | undefined) => {
  if (!fields) {
    return;
  }

  const unDeeped = fields.reduce(
    (previous, current) => ({ ...previous, [current]: {} }),
    {}
  );

  const deeped = deepen(unDeeped);
  const truefied = truefyEmpty(deeped);

  return addSelectToNested(truefied);
};
