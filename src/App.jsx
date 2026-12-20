
import Content from './Comp1/Content.jsx';
import Footer from './Comp1/Footer.jsx';
import Header from'./Comp1/Header.jsx';

function App() {
  
  let User = "John Doe"

  return (
    <>
    < Header User={User} />
    <Content />
    <Footer User="muru"/>



    </>
  )
}

export default App
