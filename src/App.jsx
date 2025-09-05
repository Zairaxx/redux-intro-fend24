import { useSelector } from 'react-redux'
import './App.css'
import Counter from './Counter'
import Users from './Users'
function App() {

  return (
    <>
      <h1>Redux intro</h1>
      <Counter/>
      <Users/>
    </>
  )
}

export default App
