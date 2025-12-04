import axios from 'axios'
import { useEffect, useState } from 'react';
import Card from './Card';


export default function App() {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)



  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)

    setUserData(response.data)
  }
  useEffect(function () {
    getData()
  }, [index])

  var printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 translate-x-1/2 translate-y-1/2 '>Loading...</h3>

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {

      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }



  return (
    <>
      <div className="bg-black min-h-screen p-4 text-white flex flex-col">

  {/* Cards Container */}
  <div
    className="
      flex flex-wrap gap-6 p-3 mt-4 
      justify-center 
      sm:justify-start 
      md:gap-8 
    "
  >
    {printUserData}
  </div>

  {/* Pagination */}
  <div
    className="mt-auto w-full flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 py-6
      bg-zinc-950/60 
      backdrop-blur-md 
      rounded-xl 
      shadow-lg
    "
  >
    <button
      onClick={() => {
        if (index > 1) {
          setIndex(index - 1);
          setUserData([]);
        }
      }}
      className="bg-gradient-to-r from-yellow-300 to-amber-500 text-black font-semibold 
        px-6 py-2 
        rounded-xl 
        w-full sm:w-auto 
        hover:opacity-90 
        active:scale-95 
        transition-all
        shadow-md
      "
    >
      Prev
    </button>

    <h1 className="text-xl sm:text-2xl font-bold tracking-wide">
      Page {index}
    </h1>

    <button
      onClick={() => {
        setIndex(index + 1);
        setUserData([]);
      }}
      className="bg-gradient-to-r from-yellow-300 to-amber-500 text-black font-semibold 
        px-6 py-2 
        rounded-xl 
        w-full sm:w-auto 
        hover:opacity-90 
        active:scale-95 
        transition-all
        shadow-md
      "
    >
      Next
    </button>
  </div>

</div>



    </>
  )
}
