
import { RouterProvider } from 'react-router-dom'
import './App.css'
import routes from './routes/Routes'
import ProductProvider from './context/ProductProvider'
import { Toaster } from 'sonner'

function App() {
  

  return (
    <>
    <ProductProvider>
      <Toaster richColors position='bottom-right' closeButton />
    <RouterProvider router={routes} />
    </ProductProvider>
      
    </>
  )
}

export default App
