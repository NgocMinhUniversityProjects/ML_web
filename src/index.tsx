import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import MRPage from './components/MR_page';
import BTL1 from './components/BTL1_page';
import BTL2 from './components/BTL2_page';
import BTL3 from './components/BTL3_page';
import Main from './components/main';

import BTL1VN from './components/BTL1_page/index_vn';
import BTL2VN from './components/BTL2_page/index_vn';
import BTL3VN from './components/BTL3_page/index_vn';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/"     element={<Main />} />
        <Route path="/main" element={<Main />} />
        <Route path='/btl1' element={<BTL1VN />}/>
        <Route path='/btl2' element={<BTL2VN />}/>
        <Route path='/btl3' element={<BTL3VN />}/>
        <Route path="/mr"   element={<MRPage />} />

        <Route path='/btl1en' element={<BTL1 />}/>
        <Route path='/btl2en' element={<BTL2 />}/>
        <Route path='/btl3en' element={<BTL3 />}/>
      </Routes>
    </Router>
  );
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
