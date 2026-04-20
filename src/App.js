// src/App.js
import React from 'react';
import Item from './Item';

function App() {
  const name = "Yuna";

  return (
    <>
      <h1>Hello, {name}!</h1>
      <p>Welcome to React with JSX.</p>
    </>
  );
}

function App() {
  const items = ['Item 1', 'Item 2', 'Item 3'];

  return (
    <>
      <h2>My Items:</h2>
      <ul>
        {items.map((item, index) => (
          <Item key={index} name={item} />
        ))}
      </ul>
    </>
  );
}