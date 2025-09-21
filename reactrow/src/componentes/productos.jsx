import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchProductos } from "./promise.jsx";

function Productos() {
    const {categoryId} = useParams();
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProductos()
        .then ((r)=>{
            if (categoryId){
                setProductos(r.filter(item => item.category === categoryId));
            }
            else{
                setProductos(r);    
            }
        })
            .finally(() => {
                setLoading(false);
            });
    }, [categoryId]);
    if (loading) {
        return <h2>Cargando productos...</h2>
    }

    return (
        <div>
            <h2>{categoryId ? categoryId.toUpperCase(): "Productos" }</h2>
        {productos.map((item) => (
            <div key={item.id}>
                <h2>{item.name}</h2>
                <p>{item.description}</p>
                <img src={item.img} alt={item.name} width="200" /> 
                </div>
                
              ))}
</div>
    ); }


    export default Productos;