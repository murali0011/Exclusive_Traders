import { useState, useEffect } from 'react';

const Products = ({ industry, goBackToIndustries, searchTerm }) => {
    const [selectedBrand, setSelectedBrand] = useState('');

    // Scroll to top when component mounts
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    // Sample product data for all industries
    const productsData = {
        Chocolate: {
            name: "Chocolate Products",
            brands: ["Cadbury", "Lindt", "Ferrero Rocher", "Hershey's", "Godiva", "Toblerone"],
            products: [
                { id: 1, name: "Dark Chocolate Bar", brand: "Lindt", price: "$4.99" },
                { id: 2, name: "Milk Chocolate Truffles", brand: "Ferrero Rocher", price: "$12.99" },
                { id: 3, name: "White Chocolate", brand: "Cadbury", price: "$3.99" },
                { id: 4, name: "Chocolate Assortment", brand: "Godiva", price: "$24.99" },
                { id: 5, name: "Chocolate with Nuts", brand: "Toblerone", price: "$6.99" },
                { id: 6, name: "Chocolate Syrup", brand: "Hershey's", price: "$2.99" }
            ]
        },
        Rice: {
            name: "Wheat & Grain Products",
            brands: ["Uncle Ben's", "Basmati", "Jasmine", "Arborio", "Quinoa", "Brown Rice Co"],
            products: [
                { id: 1, name: "Basmati Rice", brand: "Basmati", price: "$8.99" },
                { id: 2, name: "Jasmine Rice", brand: "Jasmine", price: "$7.99" },
                { id: 3, name: "Whole Wheat", brand: "Uncle Ben's", price: "$5.99" },
                { id: 4, name: "Arborio Rice", brand: "Arborio", price: "$9.99" },
                { id: 5, name: "Organic Quinoa", brand: "Quinoa", price: "$6.99" },
                { id: 6, name: "Brown Rice", brand: "Brown Rice Co", price: "$4.99" }
            ]
        },
        Perfumes: {
            name: "Perfume Collections",
            brands: ["Chanel", "Dior", "Gucci", "Versace", "Calvin Klein", "Tom Ford"],
            products: [
                { id: 1, name: "Chanel No. 5", brand: "Chanel", price: "$120.00" },
                { id: 2, name: "Sauvage", brand: "Dior", price: "$95.00" },
                { id: 3, name: "Bloom", brand: "Gucci", price: "$110.00" },
                { id: 4, name: "Eros", brand: "Versace", price: "$85.00" },
                { id: 5, name: "Eternity", brand: "Calvin Klein", price: "$75.00" },
                { id: 6, name: "Black Orchid", brand: "Tom Ford", price: "$150.00" }
            ]
        },
        Clothes: {
            name: "Fashion Collection",
            brands: ["Nike", "Adidas", "Zara", "H&M", "Levi's", "Tommy Hilfiger"],
            products: [
                { id: 1, name: "Running Shoes", brand: "Nike", price: "$120.00" },
                { id: 2, name: "Sports T-shirt", brand: "Adidas", price: "$25.00" },
                { id: 3, name: "Casual Dress", brand: "Zara", price: "$45.00" },
                { id: 4, name: "Denim Jeans", brand: "Levi's", price: "$65.00" },
                { id: 5, name: "Summer Collection", brand: "H&M", price: "$35.00" },
                { id: 6, name: "Polo Shirt", brand: "Tommy Hilfiger", price: "$55.00" }
            ]
        },
        Electronics: {
            name: "Electronics & Gadgets",
            brands: ["Apple", "Samsung", "Sony", "LG", "Dell", "HP"],
            products: [
                { id: 1, name: "iPhone 15", brand: "Apple", price: "$999.00" },
                { id: 2, name: "Galaxy S24", brand: "Samsung", price: "$899.00" },
                { id: 3, name: "PlayStation 5", brand: "Sony", price: "$499.00" },
                { id: 4, name: "OLED TV", brand: "LG", price: "$1299.00" },
                { id: 5, name: "Laptop", brand: "Dell", price: "$799.00" },
                { id: 6, name: "Printer", brand: "HP", price: "$299.00" }
            ]
        },
        Fruits: {
            name: "Fresh Fruits",
            brands: ["Del Monte", "Dole", "Chiquita", "Sunkist", "Wonderful", "Ocean Spray"],
            products: [
                { id: 1, name: "Fresh Apples", brand: "Del Monte", price: "$3.99" },
                { id: 2, name: "Bananas", brand: "Dole", price: "$1.99" },
                { id: 3, name: "Oranges", brand: "Sunkist", price: "$4.99" },
                { id: 4, name: "Grapes", brand: "Wonderful", price: "$5.99" },
                { id: 5, name: "Berries", brand: "Dole", price: "$6.99" },
                { id: 6, name: "Tropical Mix", brand: "Chiquita", price: "$7.99" }
            ]
        },
        Vegetables: {
            name: "Fresh Vegetables",
            brands: ["Green Giant", "Fresh Express", "Earthbound", "Mann's", "Grimmway", "Bunny"],
            products: [
                { id: 1, name: "Carrots", brand: "Grimmway", price: "$2.99" },
                { id: 2, name: "Broccoli", brand: "Green Giant", price: "$3.49" },
                { id: 3, name: "Spinach", brand: "Fresh Express", price: "$2.79" },
                { id: 4, name: "Bell Peppers", brand: "Mann's", price: "$4.99" },
                { id: 5, name: "Potatoes", brand: "Earthbound", price: "$3.99" },
                { id: 6, name: "Lettuce", brand: "Bunny", price: "$1.99" }
            ]
        },
        Spices: {
            name: "Spices Collection",
            brands: ["McCormick", "Badia", "Simply Organic", "Frontier", "Spice Islands", "The Spice Hunter"],
            products: [
                { id: 1, name: "Black Pepper", brand: "McCormick", price: "$5.99" },
                { id: 2, name: "Cumin Powder", brand: "Badia", price: "$4.49" },
                { id: 3, name: "Turmeric", brand: "Simply Organic", price: "$6.99" },
                { id: 4, name: "Cinnamon", brand: "Spice Islands", price: "$3.99" },
                { id: 5, name: "Chili Powder", brand: "Frontier", price: "$4.99" },
                { id: 6, name: "Garlic Powder", brand: "The Spice Hunter", price: "$5.49" }
            ]
        },
        Pulses: {
            name: "Pulses & Lentils",
            brands: ["Goya", "Bob's Red Mill", "Lentils", "Patel Brothers", "Taj", "Deep"],
            products: [
                { id: 1, name: "Red Lentils", brand: "Bob's Red Mill", price: "$3.99" },
                { id: 2, name: "Chickpeas", brand: "Goya", price: "$2.99" },
                { id: 3, name: "Black Beans", brand: "Patel Brothers", price: "$3.49" },
                { id: 4, name: "Kidney Beans", brand: "Taj", price: "$3.29" },
                { id: 5, name: "Mung Beans", brand: "Deep", price: "$4.99" },
                { id: 6, name: "Pinto Beans", brand: "Goya", price: "$2.79" }
            ]
        },
        'Dry Fruits': {
            name: "Dry Fruits & Nuts",
            brands: ["Blue Diamond", "Wonderful", "Planters", "Kirkland", "Emerald", "Fisher"],
            products: [
                { id: 1, name: "Almonds", brand: "Blue Diamond", price: "$8.99" },
                { id: 2, name: "Walnuts", brand: "Wonderful", price: "$7.99" },
                { id: 3, name: "Cashews", brand: "Planters", price: "$9.99" },
                { id: 4, name: "Pistachios", brand: "Kirkland", price: "$10.99" },
                { id: 5, name: "Raisins", brand: "Emerald", price: "$4.99" },
                { id: 6, name: "Mixed Nuts", brand: "Fisher", price: "$12.99" }
            ]
        },
        Flowers: {
            name: "Rose & Flowers",
            brands: ["Roses Only", "ProFlowers", "FTD", "Teleflora", "Bouqs", "Urban Stems"],
            products: [
                { id: 1, name: "Red Roses", brand: "Roses Only", price: "$29.99" },
                { id: 2, name: "Mixed Bouquet", brand: "ProFlowers", price: "$39.99" },
                { id: 3, name: "Lilies", brand: "FTD", price: "$34.99" },
                { id: 4, name: "Tulips", brand: "Teleflora", price: "$24.99" },
                { id: 5, name: "Orchids", brand: "Bouqs", price: "$49.99" },
                { id: 6, name: "Sunflowers", brand: "Urban Stems", price: "$27.99" }
            ]
        },
        Oil: {
            name: "Cooking Oils",
            brands: ["Bertolli", "Pompeian", "Crisco", "Wesson", "Great Value", "Colavita"],
            products: [
                { id: 1, name: "Olive Oil", brand: "Bertolli", price: "$12.99" },
                { id: 2, name: "Coconut Oil", brand: "Pompeian", price: "$9.99" },
                { id: 3, name: "Vegetable Oil", brand: "Crisco", price: "$5.99" },
                { id: 4, name: "Sunflower Oil", brand: "Wesson", price: "$7.99" },
                { id: 5, name: "Canola Oil", brand: "Great Value", price: "$4.99" },
                { id: 6, name: "Avocado Oil", brand: "Colavita", price: "$14.99" }
            ]
        },
        Beverages: {
            name: "Beverages & Drinks",
            brands: ["Coca-Cola", "Pepsi", "Nestlé", "Starbucks", "Red Bull", "Monster"],
            products: [
                { id: 1, name: "Cola Drink", brand: "Coca-Cola", price: "$1.99" },
                { id: 2, name: "Energy Drink", brand: "Red Bull", price: "$2.99" },
                { id: 3, name: "Bottled Water", brand: "Nestlé", price: "$0.99" },
                { id: 4, name: "Iced Coffee", brand: "Starbucks", price: "$3.49" },
                { id: 5, name: "Sports Drink", brand: "Pepsi", price: "$1.49" },
                { id: 6, name: "Fruit Juice", brand: "Monster", price: "$2.49" }
            ]
        },
        Tea: {
            name: "Tea Collections",
            brands: ["Lipton", "Twinings", "Celestial Seasonings", "Bigelow", "Tetley", "Yogi"],
            products: [
                { id: 1, name: "Green Tea", brand: "Lipton", price: "$3.99" },
                { id: 2, name: "English Breakfast", brand: "Twinings", price: "$4.99" },
                { id: 3, name: "Herbal Tea", brand: "Celestial Seasonings", price: "$5.49" },
                { id: 4, name: "Earl Grey", brand: "Bigelow", price: "$4.29" },
                { id: 5, name: "Chamomile", brand: "Tetley", price: "$3.79" },
                { id: 6, name: "Peppermint", brand: "Yogi", price: "$5.99" }
            ]
        }
    };

    const industryData = productsData[industry] || {
        name: "Products",
        brands: ["Brand 1", "Brand 2", "Brand 3", "Brand 4", "Brand 5", "Brand 6"],
        products: [
            { id: 1, name: "Sample Product", brand: "Sample Brand", price: "$0.00" }
        ]
    };

    // Filter products based on search term and selected brand
    const filteredProducts = industryData.products.filter(product =>
        (product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (selectedBrand === '' || product.brand === selectedBrand)
    );

    const handleBrandClick = (brand) => {
        setSelectedBrand(brand === selectedBrand ? '' : brand);
    };

    const clearBrandFilter = () => {
        setSelectedBrand('');
    };

    return (
        <section id="products" className="py-20 bg-dark min-h-screen">
            <div className="container mx-auto px-4">
                {/* Main Content Layout */}
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar - Always visible, takes 25% on large screens */}
                    <div className="lg:w-1/4 lg:-ml-4">
                        <div className="bg-white/5 rounded-lg p-6 sticky top-24">
                            {/* Back Button */}
                            <button
                                onClick={goBackToIndustries}
                                className="flex items-center text-secondary hover:text-accent transition-colors text-lg mb-6 w-full text-left py-3 px-4 rounded-lg bg-white/10 hover:bg-white/20"
                            >
                                <i className="fas fa-arrow-left mr-3"></i>
                                Back to Industries
                            </button>
                            
                            {/* Categories Section */}
                            <div className="mb-6">
                                <h3 className="text-xl font-semibold text-secondary mb-4 flex items-center">
                                    <i className="fas fa-tags mr-2"></i>
                                    Categories
                                </h3>
                                <div className="space-y-2">
                                    {industryData.brands.map((brand, index) => (
                                        <div
                                            key={index}
                                            onClick={() => handleBrandClick(brand)}
                                            className={`p-3 rounded-lg hover:bg-white/20 transition-all duration-300 cursor-pointer border ${
                                                selectedBrand === brand 
                                                    ? 'bg-secondary/30 border-secondary text-secondary' 
                                                    : 'bg-white/10 border-gray/10 text-light'
                                            }`}
                                        >
                                            <span className="font-medium">{brand}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Selected Brand Filter */}
                            {selectedBrand && (
                                <div className="p-4 bg-secondary/20 rounded-lg border border-secondary/30">
                                    <div className="flex justify-between items-center">
                                        <span className="text-light text-sm">Active filter:</span>
                                        <div className="flex items-center">
                                            <span className="text-secondary font-medium mr-2">{selectedBrand}</span>
                                            <button 
                                                onClick={clearBrandFilter}
                                                className="text-accent hover:text-secondary text-sm"
                                            >
                                                <i className="fas fa-times"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={clearBrandFilter}
                                        className="text-xs text-gray hover:text-light mt-2"
                                    >
                                        Clear filter
                                    </button>
                                </div>
                            )}

                            {/* Products Count */}
                            <div className="mt-6 p-3 bg-white/10 rounded-lg">
                                <p className="text-light text-sm">
                                    Showing <span className="text-secondary font-bold">{filteredProducts.length}</span> of{' '}
                                    <span className="text-accent font-bold">{industryData.products.length}</span> products
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Main Content - Takes 75% on large screens */}
                    <div className="lg:w-3/4">
                        {/* Industry Title */}
                        <div className="text-center mb-8">
                            <h1 className="text-4xl text-secondary mb-4 text-shadow-neon">
                                {industryData.name}
                            </h1>
                            <p className="text-gray text-lg">
                                Explore our premium collection of {industryData.name.toLowerCase()}
                            </p>
                            
                            {/* Search Results Info */}
                            {searchTerm && (
                                <div className="mt-4 inline-block bg-white/10 rounded-full px-4 py-2">
                                    <span className="text-light text-sm">
                                        Search results for: <span className="text-accent font-semibold">"{searchTerm}"</span>
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Products Grid */}
                        <div className="products-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <div key={product.id} className="product-card group">
                                    <div className="p-6 text-center">
                                        <div className="mb-4">
                                            <i className="fas fa-box text-4xl text-accent mb-3 text-shadow-neon group-hover:scale-110 transition-transform duration-300"></i>
                                            <h3 className="text-xl font-semibold text-light mb-1">{product.name}</h3>
                                            <p className="text-gray mb-2">{product.brand}</p>
                                            <span className="text-secondary text-lg font-bold">{product.price}</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="btn flex-1 bg-secondary text-dark hover:bg-accent hover:text-dark text-sm py-2">
                                                <i className="fas fa-cart-plus mr-2"></i>
                                                Add to Cart
                                            </button>
                                            <button className="btn flex-1 bg-accent text-dark hover:bg-secondary hover:text-dark text-sm py-2">
                                                <i className="fas fa-bolt mr-2"></i>
                                                Order Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* No Results Message */}
                        {filteredProducts.length === 0 && (
                            <div className="text-center py-12">
                                <i className="fas fa-search text-4xl text-gray mb-4"></i>
                                <h3 className="text-xl text-light mb-2">No products found</h3>
                                <p className="text-gray">
                                    {searchTerm 
                                        ? `No products match your search for "${searchTerm}"`
                                        : `No products available in the selected category`
                                    }
                                </p>
                                <button 
                                    onClick={clearBrandFilter}
                                    className="btn bg-accent text-dark hover:bg-secondary mt-4"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Products;