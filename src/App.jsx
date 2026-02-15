import Home from './components/home'
import ThisIsUs from './components/thisisus.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter basename='/PracticeReact'>
      <div className='h-screen w-full'> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/this-is-us" element={<ThisIsUs />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App