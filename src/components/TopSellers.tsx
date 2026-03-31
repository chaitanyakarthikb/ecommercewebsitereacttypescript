import axios from "axios";
import { useEffect, useState } from "react";

interface User {
    name: {
        first: string;
        last: string;
    };
    picture: {
        medium: string;
    };
    id: {
        name: string;
        value: string;
    }
    isFollowing: boolean;
}


export const TopSellers = () => {
    const [authors, setAuthors] = useState<User[]>([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get("https://randomuser.me/api/?results=5");
                const usersData = response.data.results.map((user: any) => ({
                    ...user,
                    isFollowing: false,
                }));
                setAuthors(usersData);
            } catch (error) {
                console.error("Error fetching authors:", error);
            }
        };

        fetchUsers();
    }, []);

    const handleFollowClick = (index: number) => {
        setAuthors((prevAuthors) =>
            prevAuthors.map((author, i) =>
                i === index ? { ...author, isFollowing: !author.isFollowing } : author
            )
        );
    };

    return (
        <div className="bg-white p-5 mx-5 mt-[5rem] border w-[20rem] rounded">
            <h2 className="text-xl font-bold mb-5">Top Sellers</h2>

            <ul>
                {authors.map((author, index) => (
                    <li key={index} className="flex items-center justify-between mb-4">
                        <section className="flex justify-center items-center">
                            <img src={author.picture.medium} alt={author.name.first} className="w-[25%] h-[25%] justify-center rounded-full" />
                            <span className="ml-4">{author.name.first} {author.name.last}</span>
                        </section>
                        <button
                            onClick={() => handleFollowClick(index)} // Corrected onClick
                            className={`py-1 px-3 rounded-md font-semibold cursor-pointer ${author.isFollowing
                                ? "bg-red-500 text-white hover:bg-red-600"
                                : "border border-gray-300 hover:bg-gray-100"
                                }`}
                        >
                            {author.isFollowing ? "Unfollow" : "Follow"}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};