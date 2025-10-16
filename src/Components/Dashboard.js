import React, { useEffect, useState } from "react"
import axios from "axios"
import "./Dashboard.css"

const Dashboard = () => {
  const [data, setData] = useState([])
  const api = "http://localhost:2222"

  useEffect(() => {
    axios.get(`${api}/list`).then((res) => {
    setData(res.data)
  }).catch((err) => {
    setData(err)
    console.log("Error fetching data:", err.toStringfy())
  })
  }, []);

  // Calculate totals
  const totalIncome = data
    .filter((item) => item.type.toLowerCase() === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0)

  const totalExpense = data
    .filter((item) => item.type.toLowerCase() === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0)

  const Balance = totalIncome - totalExpense

  // Calculate percentages
  const total = totalIncome + totalExpense;
  const incomePercent = total ? (totalIncome / total) * 100 : 0;
  const expensePercent = total ? (totalExpense / total) * 100 : 0;

  return (
    <div className="dashboard">
      <div className="pie-section">
        <h1>Income vs Expense</h1>
        <div
          className="simple-circle"
          style={{
            background: `conic-gradient(#00C49F ${incomePercent}%, #FF4B4B 0)`,
          }}
        ></div>
        <div className="simple-legend">
          <p><span className="dot green"></span> Income: {incomePercent.toFixed(0)}%</p>
          <p><span className="dot red"></span> Expense: {expensePercent.toFixed(0)}%</p>
        </div>
      </div>

<div className="summary-section">
        <div className="summary-item">
          <h3>Income</h3>
          <p>₹{totalIncome.toLocaleString()}</p>
        </div>
        <div className="summary-item">
          <h3>Expense</h3>
          <p>₹{totalExpense.toLocaleString()}</p>
        </div>
        <div className="summary-item">
          <h3>Balance</h3>
          <p>₹{Balance.toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
