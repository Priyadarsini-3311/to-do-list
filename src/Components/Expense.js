import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import '../Components/expense.css'

const Expense = () => {
  const [list, setList] = useState([])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    axios.get('http://localhost:2222/list').then(res => {
      const expenses = res.data.filter(item => item.type.toLowerCase() === 'expense')
      setList(expenses)
      setTotal(expenses.reduce((acc, item) => acc + Number(item.amount), 0))
    })
  }, [])

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2>All Expense Records</h2>
      <h3>Total Expense: ₹{total}</h3>
      <table border="1" style={{ margin: '20px auto', width: '80%' }}>
        <thead>
          <tr>
            <th>Sno</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {list.map((item, id) => (
            <tr key={id}>
              <td>{item.sno}</td>
              <td>{item.description}</td>
              <td>{item.amount}</td>
              <td>{item.date?.slice(0, 10)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Expense
