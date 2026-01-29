import Header from './components/Header'
import { StrictMode } from 'react'
import Main from './components/Main'
import './App.css'
 const App=()=>{
  return (
    <StrictMode>
    
        
        <div className="container">
          <Header />
          <Main />
        </div>
    </StrictMode>
  )
}
export default App;