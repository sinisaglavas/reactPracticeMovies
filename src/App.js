import logo from './logo.svg';
import './App.css';

const API_KEY = "c0f4423d";
// Prvi korak je pregledati API dokumentaciju
// param t => search by title
// https://www.omdbapi.com/?t=Terminator&apikey=c0f4423d

console.log(process.env.REACT_APP_OMDBAPI_KEY, process.env.REACT_APP_OMDBAPI_URL);

// fetch nije najbolji nacin -> ne pretvara podatke odmah u json
// -> nema error handling
fetch("https://www.omdbapi.com/?t=Terminator&apikey=c0f4423d")
    .then(response => response.json()) // pretvara odgovor u JSON
    .then(jsonResponse => console.log(jsonResponse));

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
