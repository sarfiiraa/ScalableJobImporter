import { parseStringPromise } from 'xml2js';

export const xmlToJson = async (xml) => {
  const parsed = await parseStringPromise(xml, { explicitArray: false, mergeAttrs: true });
  return parsed;
};
