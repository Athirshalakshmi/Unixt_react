import { useState, createContext } from 'react';
import Header from './Comp1/Header.jsx';
import Footer from './Comp1/Footer.jsx';
import Content from './Comp1/Content.jsx';    
import './App.css';     

export let Usercontext = createContext();

function App() {

  return (
    <>

        <Header />
   
       

         <Content />

          <Footer />

         </>

  );
}

export default App;
