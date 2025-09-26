import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Contact } from './pages/Contact';
import { Navbar } from './pages/Navbar';
import { CatFact } from './pages/CatFacts';
import { Profile } from './pages/Profile';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createContext,useState } from 'react';

export const AppContext = createContext();

function App() {
  const [ userName, setUserName ] = useState("Esha");

  const query = new QueryClient({
    defaultOptions :{
      queries : {
        refetchOnWindowFocus : true
      },
    },
  })
  return(
    <div className="App">
      <AppContext.Provider value={{userName, setUserName}}>
        <QueryClientProvider client={query}>
          <Router>
            <Navbar/>
            <Routes>
              <Route path="/" element={<Home/>}></Route>
              <Route path="/menu" element={<Menu/>}></Route>
              <Route path="/profile" element={<Profile/>}></Route>
              <Route path="/contact" element={<Contact/>}></Route>
              <Route path="/catFacts" element={<CatFact/>}/>
              <Route path="*" element={<h1>Page Not Found</h1>}></Route>
            </Routes>
          </Router>
        </QueryClientProvider>
      </AppContext.Provider>
    </div>
      
  )
}
export default App;
