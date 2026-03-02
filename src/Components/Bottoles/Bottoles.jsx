import React, { use, useEffect, useState } from 'react';
import Bottole from '../Bottole/Bottole';
import Carts from '../Carts/Carts';
import { addCart, getCart, removeCart, } from '../../Utility/Utility';

const Bottoles = ({ promiseBottoles }) => {
    const promiseBottolsDatas = use(promiseBottoles);
    // console.log(promiseBottolsDatas);
    // use State code here now;
    const [carts, setCarts] = useState([]);
    // handle buy btn code here now;
    const handleBuy = (bottole) => {
        // console.log("buy btn clicked", bottole);
        const newBotole = [...carts, bottole];
        setCarts(newBotole)
        // local stroge add id;
        addCart(bottole.id)
    }
    // Delete btn code start here;
    const handleDelete = (id) => {
        // console.log("Delete btn clicked",id);
        const remainigCarts = carts.filter(cart => cart.id !== id);
        setCarts(remainigCarts)
        removeCart(id)
    }

    // local stroge thek data get korbo;
    useEffect(() => {
        const getAllCart = getCart();
        const matchId = [];
        for (const cartId of getAllCart) {
            const singleCart = promiseBottolsDatas.find(bottle => bottle.id === cartId);
            if (singleCart) {
                matchId.push(singleCart)
            }
            // console.log(cartId);
        }
        setCarts(matchId)
        // ✅✅✅✅✅✅✅✅ localStorage thek data aslo then ar relod korle jabe na 
    }, [promiseBottolsDatas])
    return (
        <div>
            <h1 className='font-semibold text-2xl text-center md:text-left pb-4 md:ml-15'>Tottal Bottoles ({carts.length})</h1>

            {/* Cats code start here now */}

            <div className="md:flex justify-between items-start gap-8 w-11/12 mx-auto">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full md:w-7/12">
                    {
                        promiseBottolsDatas.map(bottole => (
                            <Bottole
                                key={bottole.id}
                                bottole={bottole}
                                handleBuy={handleBuy}
                            />
                        ))
                    }
                </div>

                <div className="w-full md:w-5/12 border-4 border-gray-400 p-4 ">
                    <h1 className='font-bold text-center text-2xl'>Add To Cut</h1>
                    <Carts handleDelete={handleDelete} carts={carts} />
                </div>

            </div>



        </div>
    );
};

export default Bottoles;