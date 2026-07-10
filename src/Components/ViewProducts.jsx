import React from 'react'
import NavBar from './NavBar'
import { useState as useReact } from 'react'

const ViewProducts = () => {

    const [data, showData] = useReact(
        [
            { "name": "Keyboard", "image": "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHByb2R1Y3R8ZW58MHwwfDB8fHww", "description": "Some quick example text to build on the card title and make up the bulk of the card’s content.", "price": 19.99 },
            { "name": "Smartwatch", "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdCUyMGltYWdlfGVufDB8MHwwfHx8MA%3D%3D", "description": "Some quick example text to build on the card title and make up the bulk of the card’s content.", "price": 29.99 },
            { "name": "Camera", "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZHVjdCUyMGltYWdlfGVufDB8MHwwfHx8MA%3D%3D", "description": "Some quick example text to build on the card title and make up the bulk of the card’s content.", "price": 39.99 },
            { "name": "Sneakers", "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZHVjdHxlbnwwfDB8MHx8fDA%3D", "description": "Some quick example text to build on the card title and make up the bulk of the card’s content.", "price": 49.99 },
            { "name": "Product 5", "image": "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvZHVjdHxlbnwwfDB8MHx8fDA%3D", "description": "Some quick example text to build on the card title and make up the bulk of the card’s content.", "price": 59.99 },
            { "name": "Product 6", "image": "https://images.unsplash.com/photo-1619008054959-921a896885c7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTJ8fHByb2R1Y3R8ZW58MHwwfDB8fHww", "description": "Some quick example text to build on the card title and make up the bulk of the card’s content.", "price": 69.99 },
            { "name": "Product 7", "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHByb2R1Y3R8ZW58MHwwfDB8fHww", "description": "Some quick example text to build on the card title and make up the bulk of the card’s content.", "price": 79.99 },
            { "name": "Product 8", "image": "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2R1Y3R8ZW58MHwwfDB8fHww", "description": "Some quick example text to build on the card title and make up the bulk of the card’s content.", "price": 89.99 },
            { "name": "Product 9", "image": "https://images.unsplash.com/flagged/photo-1556637640-2c80d3201be8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHByb2R1Y3R8ZW58MHwwfDB8fHww", "description": "Some quick example text to build on the card title and make up the bulk of the card’s content.", "price": 99.99 },
            { "name": "Product 10", "image": "https://images.unsplash.com/photo-1585565804112-f201f68c48b4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHByb2R1Y3R8ZW58MHwwfDB8fHww", "description": "Some quick example text to build on the card title and make up the bulk of the card’s content.", "price": 109.99 }
        ]
    )

    return (
        <div>
            <NavBar />
            <h2 className="text-center p-5">View Products</h2>
            <div className="container">
                <div className="row">
                    <div
                        className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12"
                    >
                        <div className="row g-4">
                            {data.map(
                                (value, index) => {
                                    return(
                                        <div
                                            className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-3"
                                        >
                                            <div className="card">
                                                <img
                                                    src={value.image}
                                                    className="card-img-top"
                                                    alt="..." height="200px"
                                                />
                                                <div className="card-body">
                                                    <h5 className="card-title">{value.name}</h5>
                                                    <p className="card-text">
                                                        {value.description}
                                                    </p>
                                                    <p className="card-text">
                                                        <strong>${value.price}</strong>
                                                    </p>
                                                    <a href="#" className="btn btn-primary">Add to cart</a>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                }
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewProducts