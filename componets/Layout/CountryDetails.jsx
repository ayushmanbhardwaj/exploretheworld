import { useEffect, useState, useTransition } from "react";
import { useParams } from "react-router-dom"
import { getcountrydetails } from "../../api/PostApi";
import { Loader } from "./UI/Loader";
import { NavLink } from "react-router-dom";

export const CountryDetails =()=>{
    
   const params = useParams()
      const [country, setCountry] = useState();
    const [isPending, startTransition] = useTransition();
    
      useEffect(()=>{
        startTransition(async ()=>{
          const res = await getcountrydetails(params.id);
          console.log(res)
          if(res.status===200){
               setCountry(res.data[0]);
          }
         
    
        });
      },[]);
    
      if(isPending) return <Loader/>;
    
    console.log(params)
    return (
      <section className="card country-details-card container">
        <div className="container-card bg-white-box">
          {country && (
         
         <div className="country-image grid grid-two-cols">
            <img src={country.flags.svg} alt={country.flags.alt} className="flag" />
            <div className="country-content">
              <p className="card-title">{country.name.official}</p>
                <div className="info-container">
                  <p>
                    <span className="card-description">Native Names:</span>
                    {Object.keys(country.name.nativeName)
                    .map((key)=>country.name.nativeName[key].common)
                    .join(", ")}
                    </p>
                    <p>
                      <span className="card-description">Population:</span>
                      {
                        country.population.toLocaleString()
                      }
                    </p>
                    <p>
                      <span className="card-description">Region:</span>
                      {country.region}
                    </p>
                    <p>
                      <span className="card-description">Sub-Region:</span>
                      {country.subregion}
                    </p>
                    <p>
                      <span className="card-description">
                          Capital:
                      </span>
                      {country.capital}
                    </p>
                    <p>
                      <span className="card-description">Top Level Domains:</span>
                      {country.tld[0]}
                    </p>
                  <p >
                    <span className="card-description">Currencies:</span>
                    {
                      Object.keys(country.currencies)
                      .map((key)=>country.currencies[key].name)
                      .join(", ")
                    }

                  </p>
                    <p>
                      <span className="card-description">Languages:</span>
                      {Object.keys(country.languages)
                      .map((key)=>country.languages[key])
                      .join(", ")}
                    </p>

                  </div>

          </div>
         </div>
          )}
          <div className="country-card-backBtn">
            <NavLink to ="/country" className="backBtn">
            <button>GO BACK</button>
            </NavLink>

          </div>

        </div>
        

      </section>
    )
    
}