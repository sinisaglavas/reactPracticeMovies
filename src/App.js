import logo from './logo.svg';
import './App.css';
import axios from "axios";

const API_KEY = "c0f4423d";
// Prvi korak je pregledati API dokumentaciju
// param t => search by title
// https://www.omdbapi.com/?t=Terminator&apikey=c0f4423d

console.log(process.env.REACT_APP_OMDBAPI_KEY, process.env.REACT_APP_OMDBAPI_URL);

/**
 * fetch nije najbolji nacin -> ne pretvara podatke odmah u json
 *  -> nema error handling
 *  Axios -> biblioteka koju koristimo za pozivanje API i jednostavniji je kod mnogo
 *  komanda: 'npm i axios' ili 'npm install axios'
 *  React query -> odlican takodje (ima cashing), ali mana je sto je kompleksan
  */

// fetch("https://www.omdbapi.com/?t=Terminator&apikey=c0f4423d")
//     .then(response => response.json()) // pretvara odgovor u JSON
//     .then(jsonResponse => console.log(jsonResponse));

axios.get(process.env.REACT_APP_OMDBAPI_URL+"?t=Terminator&apikey="+process.env.REACT_APP_OMDBAPI_KEY)
    .then(response => console.log(response.data))
    .catch(error => console.log(error));

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
