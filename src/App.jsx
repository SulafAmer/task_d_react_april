import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
   const [products, setProducts] = useState(["milk","egg","cheese","orange","apple","lemon","meat","egg"])
   const [enteredText, setEnteredText] = useState("")
   const [newList, setNewList] = useState([])
   const [isLoading, setIsLoading] = useState(false)




   function filterProducts(){

     let filteredList=products.filter(product=>product===enteredText)
     setNewList(filteredList)
      setIsLoading(false)

   }
   

  useEffect(()=>{
    setIsLoading(true)
    setTimeout(()=>{

      filterProducts()
    },500)

  },[enteredText])



  return (
    <>
    <div className='flex w-[50%] mx-auto justify-center  items-center'>

      <input className='border rounded-md w-60 p-2 m-3 mx-6' placeholder='enter text' onChange={(e)=>setEnteredText(e.target.value)}/>
    </div>
      {isLoading?<p className='text-green-400 text-center'>Loading</p>:<p></p>}
    <div className="flex flex-col mx-auto w-[15%]">

      {
        enteredText.length==0?
        products.map((product,index)=><p key={index} className=' text-center py-3 bg-amber-100 my-2 border rounded-md border-amber-200 mx-6'>{product}</p>):newList.map((product,index)=><p key={index} className=' text-center py-3 bg-amber-100 my-2 border rounded-md border-amber-200 mx-6'>{product}</p>)
      }
    </div>
    </>
  )
}

export default App
