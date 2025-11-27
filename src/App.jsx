import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [userdata, setUserdata] = useState([])
  const [index, setIndex] = useState(1)

  
  const getData = async()=>{
  const response= await axios.get(` https://picsum.photos/v2/list?page=${index}&limit=14`)
  setUserdata(response.data)

  }

  useEffect(function(){
    getData()

  },[index])

  let printUserData = <h3 className='text-gray-600 text-xs absolute top-1/2 left-1/2 -translatex-1/2 -translatey-1/2 font-semibold'>Loading...</h3>
  if(userdata.length > 0){
    printUserData = userdata.map(function(elem,idx) {
      return <div key={idx}>
      <a href={elem.url} target='_blank'>
          <div className='h-40 overflow-hidden w-44 rounded-xl'>
      <img className='h-full w-full object-cover' src={elem.download_url} alt='' />
      </div>
      <h2 className='font-bold text-lg'>{elem.author}</h2>
      
      </a>
      </div>
    })}

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      

        <div className='flex flex-wrap gap-4 p-2 h-[82%]'>
          {printUserData}

        </div>
        <div className='flex justify-center gap-6 items-center p-4 '>
          <button 
          style={{opacity: index==1?0.5:1}}
          className='bg-amber-400 text-sm active:scale-95 cursor-pointer text-black rounded px-4 py-2 font-semibold'
          onClick={()=>{
            if(index>1){
               setIndex(index-1)
              setUserdata([])

            }
           

          }}>
            Prev
            </button>
            <h4>Page {index}</h4>
          <button
           className='bg-amber-400 text-sm active:scale-95 cursor-pointer text-black rounded px-4 py-2 font-semibold'
            onClick={()=>{
              setUserdata([])

            setIndex(index+1)
              
              
            }}>
            Next
            </button>

        </div>

      
    </div>
  )
}

export default App
