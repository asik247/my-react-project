import React from 'react';

const Bottole = ({ bottole,handleBuy }) => {
    // console.log(bottole);
    // bottole desctring code here now;
    const { brand, id, type, material, capacity_ml, color, price_usd, img_url, in_stock } = bottole;
    return (
        <div className="w-full">
            {/* All Bottole show display code here now */}
            <div className="card bg-base-100 w-full h-[420px] shadow-md">

                {/* Image Section */}
                <figure className="h-[300px] overflow-hidden">
                    <img
                        className="w-full h-full object-cover"
                        src={img_url}
                        alt={brand}
                    />
                </figure>

                {/* Body Section */}
                <div className="card-body p-4 flex flex-col justify-between">

                    <div>
                        <h2 className="card-title text-lg font-bold">
                            {brand}
                            <div className="badge badge-secondary ml-2">
                                {in_stock ? "In Stock" : "Sold Out"}
                            </div>
                        </h2>

                        <p className="text-sm text-gray-500">
                            {type} • {color}
                        </p>

                        <p className="font-semibold mt-2">
                            ${price_usd}
                        </p>
                    </div>

                    <div className="card-actions justify-end mt-4">
                        {/* <div className="badge badge-outline">{type}</div>
                        <div className="badge badge-outline">{color}</div> */}
                        <button onClick={()=>handleBuy(bottole)} className='btn'>Buy Now</button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Bottole;

/**
 * {
    "id": 10,
    "brand": "UrbanHydrate",
    "type": "Water Bottle",
    "material": "Stainless Steel",
    "capacity_ml": 700,
    "color": "White",
    "price_usd": 15.6,
    "img_url": "https://i.ibb.co.com/39zSghhW/32863.jpg",
    "in_stock": true
}
 */