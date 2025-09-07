import React from 'react'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'

function LayOutPage() {
  return (
    <div>
       <Header/>
      <main>       
        { <Outlet/> }
      </main>
    </div>
  )
}

export default LayOutPage
