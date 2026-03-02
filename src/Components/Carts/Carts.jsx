import React from 'react';
import Cart from '../Cart/Cart';

const Carts = ({ carts,handleDelete }) => {
    // console.log(carts);
    return (
        <div className='grid md:grid-cols-2 gap-2'>
            {
                carts.map(cart => <Cart handleDelete={handleDelete} key={cart.id} cart={cart}></Cart>)
            }
        </div>
    );
};

export default Carts;