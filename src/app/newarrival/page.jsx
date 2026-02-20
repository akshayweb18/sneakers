"use client"

import React, { useEffect, useState } from 'react'
import Shoescard from '@/components/shoescard'

const Newa = () => {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("http://localhost:3001/bestseller") 
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  return (
<section>
  <div className="mx-auto px-4 bg-black pt-1 pb-10 ">
    <h2 className="text-2xl text-white font-medium py-6">Best Sellers</h2>

    {/* Scrollable container */}
    <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-lime-400 scrollbar-track-black">
      <div className="flex gap-6 whitespace-nowrap"> {/* gap between cards */}
        {products.map(product => (
          <div key={product.id} className="flex-none w-64"> {/* card width */}
            <Shoescard product={product} />
          </div>
        ))}
      </div>
    </div>
  </div>
</section>


  )
}

export default Newa
