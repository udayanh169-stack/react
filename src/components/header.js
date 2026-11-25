import logoImage from 'url:../../public/images.png';

import {useState} from 'react';


 
 
 const Header=()=>{
    let btn="Login";
    const [loggedIn, setLoggedIn]=useState(btn);
    return (
        <div className='header' >
            <div className='logo'>
                <img src={logoImage} alt='logo' />

            </div>
            <div className='nav-items'>
                <ul>
                     <li>Home</li>
                    <li>About</li>
                    <li>Cart</li>
                    <li>Contact</li>
                    <button className='login-btn' onClick={() => setLoggedIn(loggedIn === "Login" ? "Logout" : "Login")}>
                        {loggedIn}
                    </button>
                </ul>
            </div>
        </div>
    )}
  export default Header;