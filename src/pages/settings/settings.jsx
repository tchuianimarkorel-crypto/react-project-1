import React from 'react'
import { useNavigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

const Settings = () => {

const navigate =useNavigate();


function goToTheme(){
 navigate("/settings/edit-theme")
}

function goToLanguage(){
    navigate("/settings/edit-language")
}

  return (
    <div>
        <button onClick={()=>goToTheme()}>Edit Theme</button>
        <button onClick={()=>goToLanguage()}> Edit language</button>
        <Outlet/>
    </div>
  );
}

export default Settings