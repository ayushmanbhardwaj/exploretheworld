import React from 'react'
import { Outlet } from 'react-router-dom'
import Headers from './UI/Headers'
import Footer from './UI/footer'

export const AppLayout = () => {
  return (
<>
<Headers/>
<Outlet/>
<Footer/>
</>
    
  )
}

