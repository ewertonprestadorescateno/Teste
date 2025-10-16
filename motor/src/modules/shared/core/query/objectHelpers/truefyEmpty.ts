export const truefyEmpty = (object: Record<string, any>) => {
  let result = {};

  Object.keys(object).forEach((key) => {
    if (Object.keys(object[key]).length === 0) {
      result = { ...result, [key]: true };
    } else {
      result = { ...result, [key]: truefyEmpty(object[key]) };
    }
  });

  return result;
};
