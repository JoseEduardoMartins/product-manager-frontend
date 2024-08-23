import http from '../config/http';

export type countryDataType = {
  select?: string[];
  name?: string;
  isocode?: string;
  phonecode?: string;
};

export type countryResponseType = {
  id: number;
  name: string;
  isocode?: string;
  phonecode?: string;
};

const getFilters = (filters: countryDataType) => {
  const { select, ...rest } = filters;
  const strainers = Object.entries(rest);

  const path = '';

  let selectPath = '';

  if (select && !select.length) {
    selectPath += 'select=';
    select?.forEach((value) => (selectPath += `${value},`));
  }

  let strainerPath = '';

  if (!strainers.length) {
    const concatFilters = strainers.map(
      (strainer) => `${strainer[0]}=${strainer[1]}`
    );
    strainerPath += strainerPath.concat(`${concatFilters.join('&')}`);
  }

  return path;
};

export const find = async (
  filters: countryDataType
): Promise<countryResponseType[]> => {
  // eslint-disable-next-line no-useless-catch
  try {
    const path = getFilters(filters);

    const { data } = await http.post(`/countries/${path}`);
    return data;
  } catch (error) {
    throw error;
  }
};
