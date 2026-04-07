// import React from 'react'
// import { BrowserRouter, Route, Routes } from 'react-router'
// import { ThemeProvider } from "./context/ThemeContext";
// import Home from './Pages/Home'
//  import About from './Pages/About'
//  import Classes from './Pages/Classes'
//  import ClassDetail from './Pages/ClassDetail'
//  import Admissions from './Pages/Admissions'
//  import Teachers from './Pages/Teachers'
//  import Notices from './Pages/Notices'
//  import Contact from './Pages/Contact'
//  import Gallery from './Pages/Gallery'
// import Header from './Components/Header'
// import Footer from './Components/Footer'
// import './App.css'
// const App = () => {
//   return (
//     <div>
//           <ThemeProvider>
//       <BrowserRouter>
//       <Header/>
//       <Routes>
//         <Route path='/' element={<Home/>}/>   
//          <Route path='/about' element={<About/>}/>   
//          <Route path='classes' element={<Classes/>}/>    
//         <Route path="/classes/:id" element={<ClassDetail />} />
//       <Route path='/admissions' element={<Admissions/>}/>
//       <Route path='/teachers' element={<Teachers />}/>
//       <Route path='/Notices' element={<Notices />}/>
//       <Route path='/contact' element={<Contact />}/>
//  <Route path='/gallery' element={<Gallery />}/> 
    
  
//       </Routes>
//           <Footer/>
    
//       </BrowserRouter>
//       </ThemeProvider>
//     </div>
//   )
// }

// export default App



import React from 'react'
import Home from './Components2/Home'
// import About from './Components2/About'
// import Header from './Components2/Header'
// import Footer from './Components2/Footer'

const App = () => {
  return (
    <div>
<Home/>
{/* <About/>
<Header/>
<Footer/> */}
    </div>
  )
}

export default App
