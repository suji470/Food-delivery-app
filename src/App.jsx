import React, { useState, useEffect } from 'react';

function App() {
  const [searchTerm, setSearchTerm] = useState('Chicken');
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState([]);
  const [currentView, setCurrentView] = useState('menu'); // 'menu' or 'cart'

  // Function to fetch recipes dynamically from free Public Meal API
  const fetchRecipes = async (query) => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      const data = await response.json();

      if (data.meals) {
        const formattedItems = data.meals.map((meal) => ({
          id: meal.idMeal,
          name: meal.strMeal,
          description: `${meal.strCategory} - ${meal.strArea} style dish.`,
          price: 120 + (parseInt(meal.idMeal) % 200),
          image: meal.strMealThumb
        }));
        setMenuItems(formattedItems);
      } else {
        setMenuItems([]);
      }
    } catch (error) {
      console.error('Error fetching recipes:', error);
      setMenuItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes('Chicken');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecipes(searchTerm);
  };

  // Add to Cart
  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  // Remove item from Cart
  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  // Calculate Total Price
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#fafafa', minHeight: '100vh' }}>
      
      {/* 1. TOP NAVBAR / HEADER (ALWAYS VISIBLE) */}
      <nav style={{
        backgroundColor: '#111827',
        color: 'white',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 
          onClick={() => setCurrentView('menu')} 
          style={{ margin: 0, cursor: 'pointer', fontSize: '22px', fontWeight: 'bold' }}
        >
          Food Delivery App
        </h2>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span 
            onClick={() => setCurrentView('menu')} 
            style={{ 
              cursor: 'pointer', 
              fontWeight: currentView === 'menu' ? 'bold' : 'normal',
              borderBottom: currentView === 'menu' ? '2px solid white' : 'none',
              paddingBottom: '2px'
            }}
          >
            Menu / Recipes
          </span>

          {/* Cart Button with Counter */}
          <button 
            onClick={() => setCurrentView('cart')}
            style={{
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '14px'
            }}
          >
            Cart ({cart.length})
          </button>
        </div>
      </nav>

      {/* 2. BODY CONTENT (Menu OR Cart Page View) */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '20px' }}>
        
        {currentView === 'cart' ? (
          /* CART PAGE VIEW */
          <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h2 style={{ marginTop: 0 }}>Your Order Cart</h2>
            
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '30px 0', color: '#6b7280' }}>
                <p>Your cart is empty!</p>
                <button 
                  onClick={() => setCurrentView('menu')}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#111827',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <div>
                {cart.map((item, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid #e5e7eb',
                    padding: '12px 0'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                      <div>
                        <h4 style={{ margin: '0 0 5px 0' }}>{item.name}</h4>
                        <span style={{ fontWeight: 'bold' }}>₹{item.price}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeFromCart(index)}
                      style={{
                        backgroundColor: '#fee2e2',
                        color: '#dc2626',
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <div style={{ marginTop: '20px', textAlign: 'right' }}>
                  <h3>Total Amount: ₹{totalPrice}</h3>
                  <button style={{
                    padding: '12px 30px',
                    backgroundColor: '#16a34a',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}>
                    Checkout Now
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* MENU / SEARCH VIEW */
          <>
            {/* Search Bar Form */}
            <div
              style={{
                backgroundColor: '#f3f4f6',
                padding: '25px',
                borderRadius: '12px',
                marginBottom: '30px',
                textAlign: 'center'
              }}
            >
              <h3 style={{ marginTop: 0, marginBottom: '15px' }}>Dynamic Food Search</h3>
              <form onSubmit={handleSearch} style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                <input
                  type="text"
                  placeholder="Type any food item (e.g. Pizza, Biryani, Pasta, Burger, Cake)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    padding: '12px 18px',
                    width: '60%',
                    borderRadius: '25px',
                    border: '1px solid #ccc',
                    fontSize: '15px',
                    outline: 'none'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: '12px 25px',
                    backgroundColor: '#111827',
                    color: 'white',
                    border: 'none',
                    borderRadius: '25px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '15px'
                  }}
                >
                  Search Food
                </button>
              </form>
            </div>

            {/* Available Items Display */}
            <h2 style={{ marginBottom: '20px' }}>Available Menu Items</h2>

            {/* Loading Indicator */}
            {loading ? (
              <div style={{ textAlign: 'center', padding: '40px 0', fontSize: '18px', color: '#4b5563' }}>
                Loading delicious items...
              </div>
            ) : menuItems.length === 0 ? (
              /* No Items Found State */
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#6b7280' }}>
                <h3>No items found for "{searchTerm}"</h3>
                <p>Try searching for Pizza, Chicken, Pasta, Rice, Beef, Salad, or Cake.</p>
              </div>
            ) : (
              /* Recipe Cards Grid */
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                  gap: '20px'
                }}
              >
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      border: '1px solid #e5e7eb',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      backgroundColor: '#fff',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '100%',
                        height: '160px',
                        objectFit: 'cover'
                      }}
                    />

                    <div
                      style={{
                        padding: '15px',
                        flexGrow: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                      }}
                    >
                      <div>
                        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>{item.name}</h3>
                        <p style={{ color: '#6b7280', fontSize: '13px', margin: '0 0 12px 0' }}>
                          {item.description}
                        </p>
                      </div>

                      <div>
                        <p style={{ fontWeight: 'bold', fontSize: '16px', margin: '0 0 12px 0' }}>
                          ₹{item.price}
                        </p>

                        <button
                          onClick={() => addToCart(item)}
                          style={{
                            width: '100%',
                            padding: '10px',
                            backgroundColor: '#111827',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '14px'
                          }}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;