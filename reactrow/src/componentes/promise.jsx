import  products from "../componentes/producto.js";
export function fetchProductos(){

    return new Promise ((resolve, reject) => {

        setTimeout(() => {
            resolve(products);
        }, 1400);
    })
 }  
 export default fetchProductos;