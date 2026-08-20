import { useState } from "react";
import ProductItem from "./../../components/product-item/product_item"
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";


function Home() {
  const navigate = useNavigate()
  const [count, setCount] = useState(60);
  const [name, setName]= useState("Itachi");
  const [products , setProducts] =useState([
    {
      id:1,
      name:"i phone ",
      price:"200000",
    },
    {
      id:2,
      name:"samsung",
      price:"24455",
    },
    {
      id:3,
      name:"Tecno",
      price:"80000"
    }
  ])

  const [productName , setProductName] = useState("")
  const [productPrice , setProductPrice] = useState("")
  const [editing , setEditing] =useState(false)
  const [editingIndex , setEditingIndex] =useState(-1)


  function changeValue(){
    let newCount = count+1
    setCount(newCount)
  }


  function updateName(el){
   console.log(el)
   setName(el.target.value)

  }
  function deleteProduct(index){
    console.log("delating product")
    let newProducts =[...products];
    newProducts.splice(index,1);
    setProducts(newProducts);
  }

  function addProduct(){
      if(productName.trim().length==0){
        toast.error("Nom du produit invalid")
        return;
      }
       if(productPrice.trim().length==0){
        toast.error("Prix du produit invalid")
        return;
      }

      let product={
        id:Math.random(),
        name:productName,
        price:productPrice,
      }

      let newProducts=[...products];
      newProducts.push(product);
      setProducts(newProducts);
      setProductName("")
      setProductPrice("")

  }


  function editProductInit(product,index){
  setProductName(product.name);
  setProductPrice(product.price);
  setEditing(true);
  setEditingIndex(index)

}


 function editProductHandler(){
       if(productName.trim().length==0){
        toast.error("Nom du produit invalid")
        return;
      }
       if(productPrice.trim().length==0){
        toast.error("Prix du produit invalid")
        return;
      }

      let newProducts=[...products]
      newProducts[editingIndex].name= productName
      newProducts[editingIndex].price= productPrice
      setProducts(newProducts)
      setEditing(false)
      setProductName("")
      setProductPrice("")

 }


 function goToLogin(){
    navigate("/login")
 }

 function goToProduct_info(){
     navigate("/product_info/666668y9y-hhhh-88hgg")
 }

 function goToRegister(){
    navigate("/register")
 }

 function goToSetting(){
  navigate("/settings")
 }


  return (
    <>

    <button onClick={()=>goToLogin()}>go to login</button>
    <button onClick={()=>goToProduct_info()}>go to Product_info</button>
    <button onClick={()=>goToRegister()}>Register</button>

  <button onClick={()=>goToSetting()}>Go to setting</button>
   
     <div>{count}</div>
     <div>{name}</div>
     <input type="text"  placeholder='enter new name' onInput={(el)=>updateName(el)}/>
     <button onClick={()=>changeValue()}>change</button>
     <div className='products-list'>
         {
      products.map((item,index)=>{
        return <ProductItem key={item.id} 
        name={item.name} 
        price={item.price} 
        onDelete={()=>deleteProduct(index)} 
         onEdit={()=>editProductInit(item,index)}/>
      })
     }
     <hr />
     {editing && <h2>Edition du produit</h2>}
     {!editing && <h2>Ajouter un produit</h2>}
    
     <input type="text" name="" id="" value={productName} placeholder='name' onInput={(el)=>setProductName(el.target.value)}/>
     <input type="number" value={productPrice} name="" id="" placeholder='price' onInput={(el)=>setProductPrice(el.target.value)}/>
     {!editing && <button onClick={()=>addProduct()}>Ajouter</button>}
     {editing && <button onClick={()=>editProductHandler()}>editer</button>}
    
     </div>
  
    </>
  )
}

export default Home;