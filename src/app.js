import React from 'react';
import ReactDOM from 'react-dom/client';


import Header from '../src/components/header.js';
import Body from '../src/components/Body.js';
import RestaurantCard from '../src/components/rescard.js';    











const AppLayout=()=>
(
    <div className='app'>
        <Header />
        <Body />
    </div>
);

const root=ReactDOM.createRoot(document.getElementById('root'));


root.render(<AppLayout />);
