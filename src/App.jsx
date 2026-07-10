import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AddProduct from './Components/AddProduct'
import SearchProduct from './Components/SearchProduct'
import DeleteProduct from './Components/DeleteProduct'
import ViewProducts from './Components/ViewProducts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes> 
        <Route path="/" element={<AddProduct />} />
        <Route path="/search" element={<SearchProduct />} />
        <Route path="/delete" element={<DeleteProduct />} />
        <Route path="/view" element={<ViewProducts />} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
