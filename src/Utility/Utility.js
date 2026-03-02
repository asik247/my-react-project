// get Data;
const getCart = () => {
    const stroedCarts = localStorage.getItem('cart');
    if (stroedCarts) {
        const stroedCartsParse = JSON.parse(stroedCarts);
        return stroedCartsParse;
    }
    return [];
}


// save Cart;
const saveCart = (cart) => {
    const saveCartStringfiy = JSON.stringify(cart);
    localStorage.setItem('cart', saveCartStringfiy)
}


// Add lg code here now;
const addCart = (id) => {
    const storedCart = getCart();
    const newCart = [...storedCart, id];
    saveCart(newCart);

}

// Remove lg storge cart;
const removeCart = (id) =>{
    const storedCart = getCart();
    const remainingCart = storedCart.filter(cartId=>cartId!==id);
    saveCart(remainingCart)
}

export { getCart, addCart,removeCart }




// get cart lg stroge;
// const getCart = ()=>{
//     const stroedCarts = localStorage.getItem('cart');
//     if(stroedCarts){
//         const stroedCartsParse = JSON.parse(stroedCarts);
//         return stroedCartsParse;
//     }
//     return []
// }

// const savCart = (cart) =>{
//     const addCartStringfiy = JSON.stringify(cart);
//     localStorage.setItem('cart',addCartStringfiy)
// }

// const addCart = (id)=>{
//     const stroedCart = getCart();
    
//     const newCart = [...stroedCart,id]
//     savCart(newCart)
// }
// export{addCart}