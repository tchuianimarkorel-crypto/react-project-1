import "./product_item.css"


function ProductItem({name,price,onDelete, onEdit}){

    function deleteProduct(){
        if(confirm("Voulez vous vraiment suprimer le produit ?")){
            onDelete();
        }
    }
    return <div className="product-item">
        <div>
           {name}
        </div>
        <div>
            {price} XAF
        </div>
        <button onClick={()=>deleteProduct()}>delete</button>
        <button onClick={onEdit}>editer</button>
    </div>;
}


export default ProductItem;