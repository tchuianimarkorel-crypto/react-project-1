
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

const Settings = () => {

const navigate =useNavigate();

useEffect(()=>{
  let theme = localStorage.getItem("theme");
  if(theme=='dark'){
    setDarkMode();
  }else{
    setWhiteMode();
  }
},[])


function goToTheme(){
 navigate("/settings/edit-theme")
}

function goToLanguage(){
    navigate("/settings/edit-language")
}

function setDarkMode(){
 // document.documentElement.setAttribute("data-theme","dark")
   document.documentElement.classList.toggle("dark");
   localStorage.setItem("theme","dark");

}
function setWhiteMode(){
  //document.documentElement.setAttribute("data-theme","white")
   document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme","light");
}


  return (
    <div>
        <button onClick={()=>goToTheme()}>Edit Theme</button>
        <button onClick={()=>goToLanguage()}> Edit language</button>

        <button onClick={()=>setDarkMode()}>Dark mode</button>
        
        <button onClick={()=>setWhiteMode()}>white mode</button>
        <Outlet/>
    </div>
  );
}

export default Settings