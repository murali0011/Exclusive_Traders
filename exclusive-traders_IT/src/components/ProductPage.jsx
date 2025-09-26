import { useState } from 'react';

const ProductPage = ({ industry, goBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const industryData = {
    food: {
      title: 'Food & Beverage Products',
      products: [
        { 
          id: 1, 
          name: 'organic', 
          title: 'Organic Food Products', 
          description: 'High-quality organic fruits, vegetables, and grains sourced from sustainable farms.', 
          price: 'From $15.99/kg',
          image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        },
        { 
          id: 2, 
          name: 'beverages', 
          title: 'Premium Beverages', 
          description: 'Artisanal juices and organic teas with global distribution.', 
          price: 'From $5.99/unit',
          image: 'https://images.unsplash.com/photo-1609951651556-6b706f7e7f64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        }
      ]
    },
    pharma: {
      title: 'Pharmaceutical Products',
      products: [
        { 
          id: 1, 
          name: 'vaccines', 
          title: 'Vaccines', 
          description: 'Temperature-controlled vaccines for global health needs.', 
          price: 'Contact for pricing',
          image: 'https://images.unsplash.com/photo-1607619056574-6df2c09a6d06?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        },
        { 
          id: 2, 
          name: 'medications', 
          title: 'Prescription Medications', 
          description: 'High-quality pharmaceuticals with secure supply chains.', 
          price: 'From $20/unit',
          image: 'https://images.unsplash.com/photo-1584308666747-84d8841f42d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        }
      ]
    },
    retail: {
      title: 'Retail Goods',
      products: [
        { 
          id: 1, 
          name: 'clothing', 
          title: 'Fashion Apparel', 
          description: 'Trendy clothing for global retail markets.', 
          price: 'From $25/unit',
          image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        },
        { 
          id: 2, 
          name: 'accessories', 
          title: 'Fashion Accessories', 
          description: 'Designer bags and jewelry for retail distribution.', 
          price: 'From $50/unit',
          image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97bd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        }
      ]
    },
    auto: {
      title: 'Automotive Products',
      products: [
        { 
          id: 1, 
          name: 'parts', 
          title: 'Auto Parts', 
          description: 'Precision-engineered components for vehicles.', 
          price: 'From $100/unit',
          image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb424?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        },
        { 
          id: 2, 
          name: 'tires', 
          title: 'High-Performance Tires', 
          description: 'Durable tires for all vehicle types.', 
          price: 'From $150/set',
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        }
      ]
    },
    electronics: {
      title: 'Electronics Products',
      products: [
        { 
          id: 1, 
          name: 'smartphones', 
          title: 'Smartphones', 
          description: 'Latest models with global distribution.', 
          price: 'From $500/unit',
          image: 'https://images.unsplash.com/photo-1511707171634-5f897206b8dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        },
        { 
          id: 2, 
          name: 'components', 
          title: 'Electronic Components', 
          description: 'High-quality chips and circuits for manufacturing.', 
          price: 'From $10/unit',
          image: 'https://images.unsplash.com/photo-1516321310766-66f1f3c9f732?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        }
      ]
    },
    industrial: {
      title: 'Industrial Parts',
      products: [
        { 
          id: 1, 
          name: 'machinery', 
          title: 'Industrial Machinery', 
          description: 'Heavy-duty equipment for manufacturing.', 
          price: 'Contact for pricing',
          image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        },
        { 
          id: 2, 
          name: 'tools', 
          title: 'Industrial Tools', 
          description: 'Precision tools for industrial applications.', 
          price: 'From $50/unit',
          image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' 
        }
      ]
    }
  };

  const data = industryData[industry] || { title: '', products: [] };
  
  const filteredProducts = data.products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="products-page py-20 bg-dark">
      <div className="container mx-auto px-4">
        <div className="products-header flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold">{data.title}</h2>
          <button 
            className="back-btn bg-primary text-white py-2 px-4 rounded-md flex items-center gap-2 cursor-pointer transition-colors duration-300 hover:bg-secondary hover:text-dark"
            onClick={goBack}
          >
            <i className="fas fa-arrow-left"></i> Back to Industries
          </button>
        </div>
        
        <div className="product-filter mb-8">
          <input 
            type="text" 
            className="product-search w-full p-3 rounded-md border border-gray" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="products-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card" data-name={product.name}>
              <div className="product-image h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                />
              </div>
              <div className="product-info p-6">
                <h3 className="text-secondary text-xl font-semibold mb-2">{product.title}</h3>
                <p className="text-gray mb-4 text-sm">{product.description}</p>
                <div className="product-price font-bold text-accent mb-4">{product.price}</div>
                <button className="btn w-full">Inquire Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;