import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';
import './App.css';
import AuthGate from './Components/AuthGate';

function App() {
  return (
    <BrowserRouter>
          <Routes>
            <Route path='/' element = {<AuthGate />} />
          </Routes>
          <SpeedInsights />
    </BrowserRouter>
  );
}

export default App;
