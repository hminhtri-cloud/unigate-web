import {newsSourceHandler} from '../server/news-source.mjs';

export const config={runtime:'edge',regions:['hkg1']};

export default async function handler(request){
  const headers=new Headers();
  let response;
  const adapter={
    statusCode:200,
    setHeader(name,value){headers.set(name,value);},
    end(body){response=new Response(body,{status:this.statusCode,headers});},
  };
  await newsSourceHandler(request,adapter);
  return response;
}
