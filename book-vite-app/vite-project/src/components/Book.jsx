import React from 'react'
import '../App.css'
const Book = ({book}) => {
    function handleButton(){
        alert("Book Added to Cart");
    }
  return (
    <div className='card'>
        <img src={book.image} alt="" width="200" height="200"/>
        <h3>Title={book.title}</h3>
        <h4>Price=₹{book.price}</h4>
        <button onClick={handleButton}>Add To Cart</button>
    </div>
  )
}

export default Book