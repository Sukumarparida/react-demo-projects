import styles from "./app.module.css";
import Display from "./components/Display";
import ButtonContainer from "./ButtonContainer";
import {useState} from "react";


function App() {
const [calval,setcalval]=useState("");
const onButtonClick =(buttonText) => {
  if(buttonText === "c"){
    setcalval("");
  }else if(buttonText === "="){
    const result =eval(calval);
    setcalval(result.toString());
  }else{
    const newdisplayval = calval + buttonText;
    setcalval(newdisplayval); 
  }
};

  return (
    <div className={styles.calculator}>
    <Display displayval={calval}/>
    <ButtonContainer 
    onButtonClick={onButtonClick}
    />
      
    </div>
  )
}

export default App
