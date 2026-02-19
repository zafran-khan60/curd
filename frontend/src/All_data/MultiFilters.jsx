import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import items from "./items";

export default function MultiFilters() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [filteredItems, setFilteredItems] = useState(items);
    const [quantities, setQuantities] = useState({});

    const filters = ["All", "pizza", "Burger", "Dinner", "Fast Food"];

    const handleFilterButtonClick = (category) => {
        setSelectedCategory(category);
    };

    useEffect(() => {
        if (selectedCategory === "All") {
            setFilteredItems(items);
        } else {
            const filtered = items.filter(
                (item) => item.category === selectedCategory
            );
            setFilteredItems(filtered);
        }
    }, [selectedCategory]);

   

  
    const handleAddToCart = (item) => {
        const qty = quantities[item.id] || 1;
        console.log("Added to cart:", item.name, "Qty:", qty);
    };

    return (
        <div>

            <div className="bg-white py-8 border-b border-gray-200 sticky top-20 z-10">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-4">
                        {filters.map((category, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleFilterButtonClick(category)}
                                className={`px-6 py-2 tracking-wider transition-all duration-300 ${selectedCategory === category
                                    ? "bg-[#D4AF37] text-black"
                                    : "bg-white border-2 border-gray-300 text-gray-700 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                                    }`}
                            >
                                {category.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>
            </div>


            <section className="py-16 ">
                <div className="max-w-6xl rounded-full mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3  gap-8">
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group bg-white border-2 rounded-[3%] border-gray-200 hover:border-[#D4AF37] transition-all duration-300 overflow-hidden"
                            >
                                
                                <div className="relative overflow-hidden h-64">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 right-4">
                                        <span className="px-3 py-1 bg-[#D4AF37] text-[#0A0A0A] text-xs tracking-wider">
                                            {item.category.toUpperCase()}
                                        </span>
                                    </div>
                                </div>

                                
                                <div className="p-6">
                                    <h3 className="text-2xl mb-2 text-[#0A0A0A]">
                                        {item.name}
                                    </h3>

                                    <p className="text-gray-600 mb-4">
                                        {item.description}
                                    </p>

                                    {/* <div className="flex items-center justify-between mb-4">
                                        <span
                                            className="text-3xl"
                                            style={{ color: "#D4AF37" }}
                                        >
                                            Rs.{item.price}
                                        </span>
                                    </div> */}

                                    {/* Quantity + Cart */}
                                    <div className="flex items-center justify-between">
                                        {/* <div className="flex items-center space-x-3 border border-gray-300">
                                            <button
                                                onClick={() =>
                                                    handleQuantityChange(item.id, -1)
                                                }
                                                className="p-2 hover:bg-gray-100"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>

                                            <span className="text-lg w-8 text-center">
                                                {quantities[item.id] || 1}
                                            </span>

                                            <button
                                                onClick={() =>
                                                    handleQuantityChange(item.id, 1)
                                                }
                                                className="p-2 hover:bg-gray-100"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div> */}

                                        <div className="flex items-center justify-between mb-4">
                                            <span
                                                className="text-3xl"
                                                style={{ color: "#D4AF37" }}
                                            >
                                                Rs.{item.price}
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => handleAddToCart(item)}
                                            className="px-6 py-2.5 bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#B8860B] transition-all duration-300 flex items-center space-x-2"
                                        >
                                            <ShoppingCart className="w-4 h-4" />
                                            <span>ADD</span>
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
