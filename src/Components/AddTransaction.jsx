import React, { useState } from 'react'

function AddTransaction({addTransaction}) {
const [text, setText] = useState("");
const [amount, setAmount] = useState(0);

const handleSubmit = (e) => {
    e.preventDefault(); 

    if(text === "" || amount === 0 ) return; 

    addTransaction({ text, amount: +amount  }); 

    setText("");
    setAmount(0)
}

  return (
    <>
        <form onSubmit={handleSubmit} className='flex flex-col items-center'>
            <input type="text" value={text} placeholder='Enter Income or Expense'
            className='py-2 px-4 m-2 border focus:outline-none focus:ring-1 duration-300 rounded-xl' onChange={(e) => setText(e.target.value) } />

            <input type="number" value={amount} placeholder='enter your amount' 
            className='py-2 px-4 m-2 border focus:outline-none focus:ring-1 duration-300 rounded-xl'
            onChange={(e)=> setAmount(e.target.value) }
            />

            <button  type='submit' className='bg-blue-500 text-white rounded-xl py-2 px-4 font-semibold'>Add Amount</button>
        </form>
    </>
  )
}

export default AddTransaction