import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card';
const App = () => {

  const [userdata, setUserData] = useState([]);
  const [index, setIndex] = useState(1)
  const totalPages = 100; // Assuming a large number of pages

  useEffect(function () {
    const getData = async () => {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
      setUserData(response.data)
    }
    getData()
  }, [index])

  let printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-semibold '>Loading...</h3>

  if (userdata.length > 0) {
    printUserData = userdata.map(function (elem, idx) {
      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }

  const handlePageChange = (page) => {
    setUserData([])
    setIndex(page)
  }

  const getPageButtons = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (index > 3) {
        pages.push('...');
      }
      const start = Math.max(2, index - 1);
      const end = Math.min(totalPages - 1, index + 1);
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) {
          pages.push(i);
        }
      }
      if (index < totalPages - 2) {
        pages.push('...');
      }
      if (totalPages > 1 && !pages.includes(totalPages)) {
        pages.push(totalPages);
      }
    }
    return pages.map((page, idx) => {
      if (page === '...') {
        return <span key={idx} className='px-3 py-1 mx-1'>...</span>;
      }
      return (
        <button
          key={idx}
          onClick={() => handlePageChange(page)}
          className={`px-3 py-1 mx-1 rounded ${page === index ? 'bg-amber-600 text-white' : 'bg-gray-600 text-white'} hover:bg-amber-500`}
        >
          {page}
        </button>
      );
    });
  };

  const pageButtons = getPageButtons();

  return (
    <div className='bg-black overflow-auto text-white h-screen p-4 '>
      <div className='text-white h-[82%] flex-wrap justify-center items-center flex gap-5 p-2 '>
        {printUserData}
      </div>
      <div className='flex flex-col justify-center items-center p-4 gap-4'>
        <div className='flex justify-center items-center gap-6'>
          <button
            style={{ opacity: index > 1 ? 1 : 0.3 }}
            onClick={() => {
              if (index > 1) {
                setIndex(index - 1)
                setUserData([])
              }
            }} className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'>Prev</button>

          <div className='flex justify-center items-center gap-2'>
            {pageButtons}

          </div>
          <button
            style={{ opacity: index < totalPages ? 1 : 0.3 }}
            onClick={() => {
              if (index < totalPages) {
                setUserData([])
                setIndex(index + 1)
              }
            }} className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'>Next</button>
        </div>

      </div >
    </div >
  )
}

export default App
