import axios from 'axios'
import { useEffect, useState } from 'react';
import Card from './Card';


export default function App() {
  const [userData, setUserData] = useState([])
  const [index,setIndex]=useState(1)

  

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data)
  }
  useEffect(function () {
    getData()
  }, [index])

  var printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 translate-x-1/2 translate-y-1/2 '>Loading...</h3>

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {

      return <div key={idx}>
        <Card elem={elem}/>       
      </div>
    })
  }



  return (
    <>
      <div className="bg-black overflow-auto h-screen p-4 text-white">

        

        <div className='text-white h-[82%] flex flex-wrap gap-4 p-2'>
          {printUserData}

        </div>
        <div className='flex justify-center gap-6 items-center p-4'>
          <button 
          onClick={()=>{
           if(index>1){
            setIndex(index-1)
            setUserData([])
             
           }
          }}
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          >Prev
          </button>
          <h1>Page {index}</h1>
          <button 
          onClick={()=>{
            setIndex(index+1)
            setUserData([])
          }}
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          >Next
          </button>
        </div>

      </div>

    </>
  )
}
