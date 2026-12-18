import { calculateRemainingTime } from "../../helperFunctions.js";
import { Link } from "react-router";

export const Card = ({ data }) => {

    const discountedPrice = (data.price * (1 - data.discountPercentage / 100)).toFixed(2);

    return (
        <Link to={`deals/${data.restaurantName}/${data.dishName}`} className="block h-full min-w-0">
            <div className="h-full overflow-hidden rounded-xl shadow-2xl card cursor-pointer">
                <div className="rounded-xl mb-4 relative">
                    {data.discountPercentage >= 15 && <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold py-1 px-3 z-10 rounded-full">HOT DEAL</span>}
                    <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold py-1 px-3 z-10 rounded-full">{data.discountPercentage}% OFF</span>
                    <span className="absolute bottom-2 left-2 bg-gray-800 text-white text-xs font-bold py-1 px-3 z-10 rounded-full">{calculateRemainingTime(data.remainingTime)}</span>
                    <span className=" object-cover rounded-t-xl">
                        <img src={data.image} alt={data.dishName} className="object-cover rounded-t-xl h-48 sm:h-56 lg:h-60 w-full" />
                    </span>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-6 lg:p-8">
                    <p className="text-gray-600 text-base sm:text-lg mb-2"><span><i className="fa-solid fa-location-dot mr-3 sm:mr-4"></i></span>{data.restaurantName}</p>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-2 break-words">{data.dishName}</h3>
                    <p className="text-gray-600 mb-4 text-base sm:text-lg">{data.dishDescription}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-auto pt-4">
                        <div>
                            <span className="text-lg sm:text-xl font-bold"><span className="line-through">&#8377;{data.price}</span><span className="text-xl sm:text-2xl font-normal text-green-600 ms-1.5"> &#8377;{discountedPrice}</span></span>
                        </div>
                        <button className="w-full sm:w-auto whitespace-nowrap bg-gray-200 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 sm:px-5 rounded-full">
                            Reserve Now
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    )
}