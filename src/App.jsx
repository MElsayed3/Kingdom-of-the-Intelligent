import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import SignUpPage from './pages/SignUpPage';
import HomePage from './pages/HomePage';
import CompleteProfilePage from './pages/CompleteProfilePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout بقى "أب" لكل الصفحات دي - بيفضل ثابت والصفحات بس اللي بتتغير جواه */}
        <Route element={<Layout />}>
          {/* { <Route path="/" element={<SignUpPage />} />} */}
          {<Route path="/home" element={<HomePage />} /> }
          {/* <Route path="/" element={<CompleteProfilePage />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;