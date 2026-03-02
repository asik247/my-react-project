import React from 'react';

const Cart = ({ cart, handleDelete }) => {
    // console.log(cart);
    return (
        <div >


            <figure className="h-[300px] overflow-hidden">
                <img
                    className="w-full h-full object-cover"
                    src={cart.img_url}
                    alt={cart.brand}
                />

            </figure>


            <div>
                <h2 className="card-title text-lg font-bold">
                    {cart.brand}
                    <div className="badge badge-secondary ml-2">
                        {cart.in_stock ? "In Stock" : "Sold Out"}
                    </div>
                </h2>

                <p className="text-sm text-gray-500">
                    {cart.type} • {cart.color}
                </p>

                <p className="font-semibold mt-2">
                    ${cart.price_usd}
                </p>
            </div>







            <button onClick={() => handleDelete(cart.id)} className='btn w-full mt-4 '>Delete</button>


        </div>
    );
};

export default Cart;