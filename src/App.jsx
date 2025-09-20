import { Button } from './components/Button'
import './App.css'

function App() {
  const handleClick = () => {
    alert('Button is clicked')
  }

  return (
    <div>
      <h1>Мій додаток</h1>
      <Button type='submit' text='Click on me' onClick={handleClick} />
    </div>
  )
}

export default App
