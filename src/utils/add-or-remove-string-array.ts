export const addOrRemoveStringArray = (
  list: string[],
  value: string,
): string[] => {
  if (list.includes(value)) {
    return list.filter((item) => item !== value);
  } else {
    return [...list, value];
  }
};
