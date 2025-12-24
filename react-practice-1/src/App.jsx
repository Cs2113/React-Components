import UserCard from "./Components/UserCard"
import './App.css'
import chirag from './assets/chirag.JPG'
import Sachin from './assets/Sachin.webp'
import vk from './assets/vk.jpg'

function App() {


  return (
 <div className="container" style={{"border-radius" : "10px"}}> 
  <UserCard name="Chirag Saxena" desc="BTECH (2021-2025)" image={chirag}/>
  <UserCard name="Virat Kohli" desc="Best white ball batsman" image={vk}/>
  <UserCard name="Sachin Tendulkar" desc="GOAT" image={Sachin}/>

 </div>
  )
}

export default App
