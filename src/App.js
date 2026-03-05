import './logo.svg';
import './App.css';
import Firstcomponent from './components/Firstcomponent';
import Secondcomponent from './components/Secondcomponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1> welcome to learning reactjs</h1>
        <h2>react is fun</h2>
        {/*below we render*/}
        <Firstcomponent/>
        <Secondcomponent/>


      </header>
    </div>
  );
}

export default App;

//jsx
