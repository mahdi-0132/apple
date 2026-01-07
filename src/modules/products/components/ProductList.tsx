import React from 'react'
import {DATA} from '../mock/product'
import ProductItems from './ProductItems'
function ProductList() {
     
  return (
    <div className='flex flex-wrap justify-between items-center w-full my-10'>
        {DATA.map(item => {
            return(
                <ProductItems key={item.name} Product={item}/>

            )  
        })}
    </div>
  )
}

export default ProductList