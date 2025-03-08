import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'

export default function App() {
  return (
    <div className="flex flex-col pl-64 h-screen bg-gray-100">
      {/* Sidebar */}
      <Header/>
      <Sidebar/>
      </div>
  )
}
