import './App.css'
import Fooditems from './components/fooditems';


function App() {

    const fooditem=["chappati","sababji","salad","juice"];
  return <>
  <h1>Healthy  Food</h1>
  <Fooditems items={fooditem}/>  // passing fooditem as props to fooditems component

  </>
}

export default App
