import catalog from './labs.json'

type Lab={dataset:string;split:string;check:string;group?:string}
export const labs:Record<string,Lab>=catalog
export const projectFor=(id:string)=>labs[id]?.group??id
