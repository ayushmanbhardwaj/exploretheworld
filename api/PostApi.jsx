import axios from "axios"

export const Api = axios.create({
    baseURL: "https://restcountries.com/v3.1",
})
 export const getcountrydata = ()=>{
  return Api.get("/all?fields=name,population,region,capital,flags")
 }; 
 export const getcountrydetails =(name)=>{
    return Api.get(`/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`)
 }