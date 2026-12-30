import React, { useState } from 'react';

function Product() {

    const [products, setProducts] = useState([]);
    const [name, setName] = useState("");
    const addProduct = () => {
        if (name === "") {
            alert("Enter product name");
        }
        else {
            setProducts([...products, name]);
            setName("");
        }
    };
    const deleteProduct = (index) => {
        setProducts(products.filter((item, i) => i !== index));
    };

    return (
        <div>
            <h1>Product Management</h1>
            <input
                type="text"
                value={name}
                placeholder="Enter product"
                onChange={(e) => setName(e.target.value)}
            />
            <button onClick={addProduct}>Add Product</button>
            <h2>Product List</h2>

            {products.map((item, index) => (
                <p key={index}>
                    {item}
                    <button onClick={() => deleteProduct(index)}>Delete</button>
                </p>
            ))}

        </div>
    );
}

export default Product;