import { Link } from "react-router-dom";

interface BookCardProps {
    id: string | number;
    title: string;
    images: string[];
    price: number;
    rating: number;
    category: string;
}

const BookCard = ({ product }: { product: BookCardProps }) => {
    const { id, title, images, price, rating, category } = product;

    return (
        <Link to={`/product/${id}`} className="block">
            <div className="border p-4 rounded-lg shadow-md hover:shadow-lg transition-transform transform hover:scale-105 duration-300 bg-white">
                <div className="w-full h-48 overflow-hidden rounded-md mb-4 bg-gray-100 flex items-center justify-center">
                    <img
                        src={images[0]}
                        alt={title}
                        className="w-full h-full object-contain"
                    />
                </div>

                <h2 className="text-lg font-bold mb-2 truncate" title={title}>{title}</h2>
                <p className="text-gray-600 text-sm mb-2 capitalize">{category}</p>

                <div className="flex justify-between items-center mt-4">
                    <span className="font-bold text-xl text-indigo-600">${price}</span>
                    <div className="flex items-center text-yellow-500">
                        <span className="mr-1">★</span>
                        <span className="text-sm font-medium">{rating}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default BookCard;
