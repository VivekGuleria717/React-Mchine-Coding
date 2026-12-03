import React from 'react'

function Pagination({nextPageFn,prevPageFn,pageNumber}) {
  return (
    <div className='bg-gray-400 p-4 h-10 items-center w-full mt-8 flex justify-center p-4'>
        <div className='px-8  cursor-pointer' onClick={prevPageFn}>
            <i className='fa-solid fa-arrow-left'></i>
        </div>
        <div>
            {pageNumber}
        </div>
        <div className='px-8  cursor-pointer' onClick={nextPageFn}>
            <i className='fa-solid fa-arrow-right'></i>
        </div>
    </div>
  )
}

export default Pagination