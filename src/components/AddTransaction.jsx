import React,{useState, useContext} from 'react'
import { GlobalContext } from '../context/GlobalState'
import { v4 as uuidv4 } from 'uuid';

const AddTransaction = () => {
    const[text, setText] = useState('')
    const[amount, setAmount] = useState(0)
    const {addTransaction} = useContext(GlobalContext)

    const onSubmit = e =>{
        e.preventDefault()

        const newTransaction ={
            id: uuidv4(),
            text,
            amount: parseInt(amount)
        }
        addTransaction(newTransaction)
    }
  return (
    <>
      <h3>Add Transaction</h3>
      <form onSubmit={onSubmit}>
        <div>
            <label>Text</label>
            <input value={text} onChange={(e)=>setText(e.target.value)} placeholder='Enter Text' />
        </div>
        <div>
            <label>Amount <br /> (negative - expenses , positive - income)</label>
            <input value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder='Enter Amount' />
        </div>
        <button className='add-btn'>Add Transaction</button>
      </form>
    </>
  )
}

export default AddTransaction
