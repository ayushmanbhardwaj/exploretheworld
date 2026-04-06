import React from 'react'
import countryData from '../api/CountryData.json'

export const About = () => {
  return (
   
   
   <section className='section-about container'>
    <h2 className='container-title'>
      HERE ARE THE INTERESTING FACTS
      <br/>
      WE,RE PROUD OF
    </h2>
    <div className='gradient-cards'>
      {
        countryData.map((dets)=>{
          const {id,countryName,population,interestingFact}= dets
          console.log(dets)
          return(
             <div className='card' key={id}>
      <div className='container-card bg-yellow-box'>
        <p className='card-title'>{dets.countryName}</p>
        <p>
          <span className='card-description'>Capital:</span>
          {dets.capital}
        </p>
        <p>
          <span className='crad-description'>Population:{population}</span>
        </p>
        <p>
          <span className='card-description'>Intersting Fact:</span>
          {dets.interestingFact}
        </p>
      </div>
      </div>
          )

        })
      }
     
    </div>
   </section>
  )
}

