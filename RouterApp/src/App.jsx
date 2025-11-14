import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Contact from './Contact';
import NotFound from './NotFound';
import './App.css'; 

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '15px', borderBottom: '1px solid #ccc' }}>

        <Link to="/" style={{ margin: '0 10px', textDecoration: 'none', fontWeight: 'bold' }}>
          Home
        </Link>
        {' | '}
        <Link to="/contact" style={{ margin: '0 10px', textDecoration: 'none', fontWeight: 'bold' }}>
          Contact
        </Link>
      </nav>

      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      
    </BrowserRouter>
  );
}

export default App;