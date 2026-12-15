import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'


const App = () => {

  const [getData, setGetData] = useState([])
  
  const [index, setIndex] = useState(1)



  useEffect(() => {
   getPost()
  }, [index])
  
   

const getPost = async()=>{
 
           const response=  await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`)

           
            setGetData(response.data)
}


let printUserData="WELCOMW TO GALLERY PROJECT"


if(getData.length>0){

   printUserData=   getData.map(function(elem,idx){
    return <div key={idx } className="border-2 border-gray-300 rounded-lg p-2 bg-black shadow-md hover:shadow-lg transition-shadow duration-300"> 
      <a href={elem.download_url} target="_blank" rel="noopener noreferrer">
        
       <img className=" hover:scale-95 w-30 h-40 object-cover w-full rounded" src={ elem.download_url} alt="" />
       </a>
       <h2 className=" text-center text-white text-lg font-bold mt-2">{elem.author}</h2>
       </div>
      
  })

 
}

  return (
    <div className='bg-gray-300' >
      
      
       
       <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5'>

        {printUserData} 

       </div>

       

       <div className='flex justify-center gap-7 mt-5 mb-5'>
        
        <button onClick={() =>{  
          if(index > 1) setIndex(index - 1)}} className="bg-blue-500 hover:bg-blue-700  text-white font-bold py-2 px-4 rounded active:scale-95 transition-transform duration-300">
          Previous
        </button>
        <h2>Page {index}</h2>
        <button onClick={() => setIndex(index + 1)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded active:scale-95 transition-transform duration-300">
          Next
        </button>

       </div>

    </div>
  )
}

export default App

