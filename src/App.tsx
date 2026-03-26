import { useState } from "react"

// counter app
const App = () => {
  // state - data of components
  // let count = 0
  const [count, setCount] = useState(0)
  // 0, data varible
  // 1, setter method

  const handlePlus = () => {
    setCount(count + 1)
  }

  const handleMin = () => {
    setCount(count - 1)
  }

  // refresh - rerender
  return (
    <div>
      <button onClick={handlePlus}>+</button>
      <h1>Count: {count}</h1>
      <button onClick={handleMin}>-</button>
    </div>
  )
}

export default App
