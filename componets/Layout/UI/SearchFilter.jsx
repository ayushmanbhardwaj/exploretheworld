export const SearchFilter =({search,setSearch,Filter,setFilter,countries,setCountries})=>{
   
   
   
        const handleinputChange=(event)=>{

        setSearch(event.target.value);
        }
         
        const handleSelectChange = (event)=>{
      
                setFilter(event.target.value)

        }
        const sortCountries=(value)=>{
            const sortCountry=[...countries].sort((a,b)=>{
                return value==="asc"
                ?a.name.common.localeCompare(b.name.common)
                :b.name.common.localeCompare(a.name.common)
            });
            setCountries(sortCountry)
        }
        
        
     
    return <section className="section-searchFilter container">
        <input type="text" 
        placeholder="search" 
        value={search}
        onChange={handleinputChange} />
        <div>
            <button className="" onClick={()=>sortCountries('asc')}>Asc</button>
        </div>
          <div>
            <button className="" onClick={()=>sortCountries('dsc')}>Desc</button>
        </div>
        
            <div>
                <select className="select-section" value={Filter} onChange={handleSelectChange}>
                    <option value="all">ALL</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">Americas</option>
                    <option value="Oceania">South America</option>
                    <option value="Europe">Europe</option>
                    <option value="Asia">Asia</option>
                </select>
            </div>
    </section>

}