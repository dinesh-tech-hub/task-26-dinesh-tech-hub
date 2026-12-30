// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;






// import React from 'react';
// import Student from './Components/One'

// function App() {
//   return(
//     <>
//     <Student name="Ram" department="Artificial Intelligence" cgpa={9.8} />
//     <Student name="Lakshman" department="Computer Science" cgpa={9.5} />
//     </>
//   )
// }

// export default App




//====================================
//2nd program


// import React from 'react';
// import Employee from './Components/Two'

// function App() {
//   return (
//     <>
//     <Employee />
//     </>
//   )
// }

// export default App






//===================================
//3rd program 


// import React from 'react';
// import Course from './Components/Three';

// function App() {
//   return(
//     <>
//     <Course />
//     </>
//   )
// }

// export default App




//===========================
//4th Program

// import React from 'react';
// import Counter from './Components/Four';

// function App() {
//   return(
//     <>
//     <Counter />
//     </>
//   )
// }

// export default App




//==========================
//5th program

// import React from 'react';
// import Focus from './Components/Five';

// function App() {
//   return(
//     <>
//     <Focus />
//     </>
//   )
// }

// export default App





//==========================/
//Module 2
//===========================


//1st program

// import React, { useState } from "react";

// import dataContext from './Module2/One/ThemeContext'
// import Nav from './Module2/One/Navbar';
// import Home from './Module2/One/Home';
// import Footer from './Module2/One/Footer';

// function App() {

//     const [themedata, setThemedata] = useState("light");

//     return (

//         <dataContext.Provider value={{ themedata, setThemedata}}>

//             <Nav />

//             <Home />
//             <Footer />

//         </dataContext.Provider>

//     );
// }

// export default App;





//=====================
//2nd program

// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Home from './Module2/Two/Home';
// import Contact from './Module2/Two/Contact';
// import About from './Module2/Two/About';

// function App() {
//     return(
//         <BrowserRouter>
//         <Routes>
//             <Route path="/" element= {<Home />} />
//             <Route path="/about" element= {<About />} />
//             <Route path="/contact" element= {<Contact />} />
//         </Routes>
//         </BrowserRouter>
//     )
// }

// export default App




//===================
//3rd program

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from './Module2/Three/Home'
// import Student from './Module2/Three/Student'

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/student/:id" element={<Student />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;




//===========================
//5th program


import React from 'react';
import Product from './Module2/Five/Product'

function App() {

    return (
        <>
            <Product />
        </>
    );

}

export default App;
