import React, { useState, useEffect } from 'react';

function RecipeForm({ addToCart }) {
  const [searchTerm, setSearchTerm] = useState('Chicken'); // Default search item
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(false);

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
        // Format API response to match our App cart item structure
        const formattedItems = data.meals.map((meal, index) => ({
          id: meal.idMeal,
          name: meal.strMeal,
          description: `${meal.strCategory} - ${meal.strArea} style dish.`,
          // Generate realistic Indian rupee pricing based on meal ID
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

  // Fetch initial default recipes on component mount
  useEffect(() => {
    fetchRecipes('Chicken');
  }, []);

  // Handle Search Button Click or Input Submission
  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecipes(searchTerm);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '10px' }}>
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
              {/* Dynamic Image from API */}
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: '100%',
                  height: '160px',
                  objectFit: 'cover'
                }}
              />

              {/* Item Card Details */}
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
    </div>
  );
}

export default RecipeForm;