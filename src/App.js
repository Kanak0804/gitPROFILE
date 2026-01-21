import Button from 'react-bootstrap/Button';
import axios from 'axios';
import { useState } from 'react';

 function App(){
  const [response, setResponse] = useState([]);
  const [inputValue, setInputValue] = useState("")

  function handleChange(event){
    console.log(event, "<<<<<");
    setInputValue(event.target.value);
  }

  function handleClick() {
    axios
        .get(`https://api.github.com/users/${inputValue}`).then((response) => {
          console.log(response.data, "<=====");
          setResponse(response.data);
      });
    }
      return (
    <>
    <p>{inputValue}</p>
    <div>
      <input type='text' value={inputValue} onChange={handleChange} placeholder='Enter your username'/>
      <br/>

   <br/>
     <Button onClick={handleClick}>
        Search
      </Button>
      <br/>
      <br/>
      {response.avatar_url && (
        <img src={response.avatar_url} width="300"/>)}
     </div>
    </>

      
     
  );
    }


  

export default App;

