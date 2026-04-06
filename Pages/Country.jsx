import React, { startTransition, useEffect, useState, useTransition } from 'react'
import { getcountrydata } from '../api/PostApi'
import { Loader } from '../componets/Layout/UI/Loader'
import { CountryCard } from '../componets/Layout/ContryCard';
import { SearchFilter } from '../componets/Layout/UI/SearchFilter';

export const Country = () => {
  const [countries, setCountries] = useState([]);
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");
  useEffect(()=>{
    startTransition(async ()=>{
      const res = await getcountrydata();
      setCountries(res.data);

    });
  },[]);

  if(isPending) return <Loader/>;

     const searchCountry=(country)=>{
            if(search){
                return country.name.common.toLowerCase().includes(search.toLowerCase())
            }
            return country;

        }
         const filterRegion=(country)=>{
          if(filter==="all") return country;
          return country.region=== filter; 
         }
    
          const filterCountries = countries.filter((country)=>searchCountry(country)&&filterRegion(country));
    
  return <section className='country-section'>
    <SearchFilter
    search={search}
    setSearch={setSearch}
    filter={filter} 
    setFilter={setFilter}
    countries={countries}
    setCountries={setCountries}
    />


<ul className='grid grid-four-cols'>
  {
    filterCountries.map((Curcountry,index)=>{
      return <CountryCard country={Curcountry} key ={index}/>


    })
  }
</ul>
  </section>
 

}

