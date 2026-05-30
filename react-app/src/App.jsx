import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import LogButton from './LogButton/LogButton'
import CustomButton from './CustomButton/customButton'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>      
      <LogButton/>
      <CustomButton
        label="Сохранить123"
        onPress={() => console.log('Сохраняем...777')}
      />
    </>
  )
}

export default App
