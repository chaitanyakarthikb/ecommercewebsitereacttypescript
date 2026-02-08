import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

interface Product {
    id: string | number;
    title: string;
    images: string[];
    price: number;
    rating: number;
    category: string;
    description: string;
}

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null)
    useEffect(() => {
        if (id) {
            axios.get(`https://dummyjson.com/products/${id}`)
                .then((res) => {
                    console.log(res.data)
                    setProduct(res.data)
                })
                .catch((err) => console.log(err))
        }
    }, [])

    if (!product) {
        return <div className="p-10 text-center text-xl text-gray-500">Loading...</div>;
    }

    return (
        <div className="py-5 lg:w-[80%] xl:w-[90%] mx-auto w-full">
            <button
                onClick={() => window.history.back()}
                className="mb-5 px-4 py-2 bg-black cursor-pointer text-white rounded-full font-semibold hover:bg-gray-800 transition"
            >
                Back
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white shadow-lg rounded-xl p-5 md:p-8">
                {/* Product Image */}
                <div className="md:h-96 h-auto flex flex-col items-center justify-center p-5 bg-gray-100 rounded-lg">
                    <img
                        src={product.images[0]}
                        alt={product.title}
                        className="max-w-full max-h-full object-contain mix-blend-multiply"
                    />
                </div>

                {/* Product Details */}
                <div className="flex flex-col justify-center">
                    <span className="text-sm text-gray-500 uppercase tracking-wide mb-2">{product.category}</span>
                    <h1 className="text-3xl font-bold mb-4 text-gray-800">{product.title}</h1>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        {product.description}
                    </p>

                    <div className="flex items-center justify-between mb-6">
                        <span className="text-2xl font-bold text-indigo-600">${product.price}</span>
                        <div className="flex items-center text-yellow-500 bg-yellow-50 px-3 py-1 rounded-full">
                            <span className="mr-1">★</span>
                            <span className="font-semibold text-gray-800">{product.rating}</span>
                        </div>
                    </div>

                    <div className="flex space-x-4">
                        <button className="flex-1 bg-black text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition transform hover:scale-105">
                            Add to Cart
                        </button>
                        <button className="flex-1 border border-gray-300 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition">
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;