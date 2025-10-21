import { useState } from 'react'
import './App.css'
import ExtractCriptoImage from '../src/components/ExtractCriptoImage'


function App() {
  const [cripto, setCripto]= useState(null)


  return (
    <>
      <h1>Random Crypto Viewer</h1>
      <div>
        <ExtractCriptoImage setCripto={setCripto} />
        
        {cripto ? (
          <div>
            <h2>{cripto.name}</h2>
            <img src={cripto.image} alt={cripto.name}/>
            <p>Precio: ${cripto.current_price}</p>
          </div>
        ) : (
          <p>Presioná el botón para ver una cripto aleatoria</p>
        )}
      </div>
    
    </>
  )
}

export default App
