import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { Content, Sidebar, Navbar} from './sections'
import { About, Blog, Contact, Home, Portfolio, Random, Resume } from "./Pages";
import { Error404, Main } from './Components';
import PortfolioData from './Data/PortfolioData';
// import './script'
import './App.css'

const App = () => {
  const [Data, setData] = useState(PortfolioData)
  const Category = ['All', ...new Set(PortfolioData.map((i) => i.category))]

  // Filter by category
  const FilterCategory = (cat) => {
    if (cat === 'All') {
      setData(PortfolioData)
    }else{
      const NewArrayCategory = PortfolioData.filter((item)=> item.category === cat);
      setData(NewArrayCategory)
    }
  }
  return <>
        <Router>
          <Home>
              <Main>
                <Sidebar/>
                <Content>
                  <Navbar/>
                  <Routes>
                    <Route path='/' element={<About/>}/> 
                    <Route path='/resume' element={<Resume/>}/>
                    <Route path='/portfolio' element={<Portfolio Data={Data} Category={Category} FilterCategory={FilterCategory} />}/> 
                    <Route path='/blog' element={<Blog/>}/> 
                    <Route path='/contact' element={<Contact/>}/>
                    <Route path='/random' element={<Random/>}/>
                    <Route path='/*' element={<Error404/>}/>
                  </Routes>
                </Content>
              </Main>
          </Home>
        </Router>
  </>
}

export default App;