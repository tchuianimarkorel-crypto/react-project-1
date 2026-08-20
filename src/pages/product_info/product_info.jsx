import React, { use, useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'

export default function Product_info() {
    const {id} =useParams();
    const [searchParams, setSearchParams]= useSearchParams();
    const [theme ,setTheme] =useState(searchParams.get("theme"));
     const [lang ,setLang] =useState(searchParams.get("langue"));


    useEffect(()=>{
        console.log("rinnung for th fiirst time")
    },[

    ])

  return (
    <>
    <div>{id}</div>
    <div> theme :{theme}</div>
    <div>
        language:{lang}
    </div>
    </>

    
  )
}

