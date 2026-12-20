import React from 'react'
import Styled from 'styled-components'
import Counter from './Counter'

export const Content = () => {
  let handleStyle = {
    backgroundColor: 'red',
    color: 'white',
    fontSize: '24px',
    boxShadow: '10px 10px 10px black',
    border: '1px solid #ccc',
  }
  const Button = Styled.button`
  background-color: blue;
  color: white;
  border: none;
  height: 40px;
  width: 100px;
`
const NewButton = Styled(Button)`
  box-shadow: 5px 5px 5px black;
  margin: 10px;
`

function printSomething() {
  console.log("Hello, World!");
}

  return (
    <main>
        <h1 style={handleStyle}>Content</h1>
        <Button onclick={printSomething()}>Click me</Button>
        <NewButton>update</NewButton>
        <Counter />
    </main>
  );
};

export default Content