import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import AuthGate from './Components/AuthGate';

function App() {
  return (
    <BrowserRouter>
          <Routes>
            <Route path='/' element = {<AuthGate />} />
          </Routes>
    </BrowserRouter>
  );
}

export default App;
