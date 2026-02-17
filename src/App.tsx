import Footer from "./components/Footer"
import { useState } from "react"
import Guitar from "./components/Guitar"
import Header from "./components/Header"
import { db } from "./data/guitarras"


function App(){

  const [ guitars] = useState(db)
  const [cart, setCar] = useState([])

  const addGuitar = guitar => {
    console.log('Recibe Guitar', guitar.nombre)
    const idExist = cart.findIndex(g => g.id === guitar.id)
    if(idExist === -1){
      const newCart = [...cart, {
        ...guitar,
        cabtidad: 1
      }]
      setCard(newCart)
    }else{
      const newCart = [...cart]
      newCart[idExist].cantidad++
      setCar(newCart)
    }
  }


  return (
    <>
    <Header ></Header>

    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {
            guitars.map(guitar => <Guitar 
              key={ guitar.id }
              imagen={ guitar.imagen }
              addGuitar={ addGuitar } 
              guitar={ guitar } 
              />)
          }

        </div>
    </main>
   <Footer></Footer>


    </>
  )
}

export default App