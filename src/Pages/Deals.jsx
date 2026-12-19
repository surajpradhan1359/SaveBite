import { useState } from "react";
import { featureDeals } from "../../data.js";
import { Card } from "../components/Card.jsx";
import { Pagation } from "../components/Pagation.jsx";

const dealsPerPage = Math.ceil(featureDeals.length / 5);

export const Deals = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const matchingDeals = featureDeals.filter((deal) => {
        const searchText = `${deal.dishName} ${deal.restaurantName}`.toLowerCase();
        return searchText.includes(searchTerm.trim().toLowerCase());
    });

    const sortedDeals = [...matchingDeals];

    console.log(sortedDeals)

    if (sortOrder === "price-low-high") {
        sortedDeals.sort((a, b) => {
            const priceA = a.price * (1 - a.discountPercentage / 100);
            const priceB = b.price * (1 - b.discountPercentage / 100);
            return priceA - priceB;
        });
    } else if (sortOrder === "price-high-low") {
        sortedDeals.sort((a, b) => {
            const priceA = a.price * (1 - a.discountPercentage / 100);
            const priceB = b.price * (1 - b.discountPercentage / 100);
            return priceB - priceA;
        });
    }

    const paginatedDeals = sortedDeals.length === 100
        ? sortedDeals.slice((currentPage - 1) * dealsPerPage, currentPage * dealsPerPage)
        : sortedDeals;
        
    return (
        <div className="max-w-7xl mx-auto my-10 px-4 sm:px-6 lg:px-0">
            <div className="grid grid-cols-1 lg:grid-cols-[16rem_minmax(0,1fr)] gap-6 items-start">
                <aside className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-5 text-gray-800">Filters</h2>
                    <div className="mb-5">
                        <label htmlFor="deal-search" className="block text-sm font-medium text-gray-700 mb-2">
                            Search deals
                        </label>
                        <input
                            id="deal-search"
                            type="search"
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            placeholder="Dish or restaurant"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20"
                        />
                    </div>
                    <div>
                        <label htmlFor="deal-sort" className="block text-sm font-medium text-gray-700 mb-2">
                            Sort by price
                        </label>
                        <select
                            id="deal-sort"
                            value={sortOrder}
                            onChange={(event) => setSortOrder(event.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20"
                        >
                            <option value="">Recommended</option>
                            <option value="price-low-high">Price: Low to High</option>
                            <option value="price-high-low">Price: High to Low</option>
                        </select>
                    </div>
                </aside>
                <section className="min-w-0">
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Featured Deals</h2>
                    {sortedDeals.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {paginatedDeals.map((deal) => (
                                <Card key={deal.id} data={deal} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-600">No deals match your search.</p>
                    )}
                    {sortedDeals.length > 0 && (
                        <Pagation currentPage={currentPage} onPageChange={setCurrentPage} />
                    )}
                </section>
            </div>
        </div>
    )
}