import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import menuData from '../data/menu.json';
import '../pages/styles/Menu.css';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const fridaySpecials = [
  {
    id: 1001,
    name: 'Grilled Salmon Delight',
    description: 'Fresh Atlantic salmon grilled to perfection, served with lemon butter and seasonal greens.',
    price: 32.99,
    badge: 'Friday Only',
  },
  {
    id: 1002,
    name: 'Stuffed Truffle Pasta',
    description: 'Handmade pasta stuffed with wild mushrooms and truffle cream, finished with parmesan.',
    price: 28.5,
    badge: 'Friday Only',
  },
  {
    id: 1003,
    name: 'Charred Wagyu Sliders',
    description: 'Mini Wagyu beef sliders with caramelized onions and house sauce on brioche.',
    price: 24.0,
    badge: 'Limited Time',
  },
];

const ultraExotic = {
  id: 2001,
  name: 'Caviar Sushi',
  description: 'Premium sushi rice topped with the finest imported caviar, gold leaf, and a hint of yuzu zest. The ultimate luxury experience.',
  price: 119.99,
};

const branches = [
  'Steakz Downtown',
  'Steakz Riverside',
  'Steakz Uptown',
];

// Special events and their menus
const specialEvents = [
  {
    name: "Steakz Downtown Anniversary",
    date: "2025-09-15",
    branch: "Steakz Downtown",
    menu: [
      { id: 3001, name: "Downtown Ribeye Celebration", description: "Aged ribeye with truffle butter and gold flakes.", price: 49.99 },
      { id: 3002, name: "Anniversary Chocolate Lava Cake", description: "Rich chocolate cake with molten center and berries.", price: 12.99 },
    ],
  },
  {
    name: "Steakz Riverside Anniversary",
    date: "2025-11-03",
    branch: "Steakz Riverside",
    menu: [
      { id: 3101, name: "Riverside Surf & Turf", description: "Filet mignon and lobster tail with garlic butter.", price: 54.99 },
      { id: 3102, name: "Riverside Berry Cheesecake", description: "Classic cheesecake with fresh river berries.", price: 10.99 },
    ],
  },
  {
    name: "Steakz Uptown Anniversary",
    date: "2025-07-22",
    branch: "Steakz Uptown",
    menu: [
      { id: 3201, name: "Uptown Tomahawk Steak", description: "Massive tomahawk steak for sharing.", price: 89.99 },
      { id: 3202, name: "Uptown Mango Mousse", description: "Light mango mousse with coconut cream.", price: 9.99 },
    ],
  },
  {
    name: "Valentine’s Day Dinner",
    date: "2025-02-14",
    branch: "All",
    menu: [
      { id: 3301, name: "Lover’s Filet", description: "Tender filet mignon for two, with heart-shaped potatoes.", price: 59.99 },
      { id: 3302, name: "Red Velvet Romance Cake", description: "Red velvet cake with cream cheese frosting.", price: 13.99 },
    ],
  },
  {
    name: "Christmas Eve Gala",
    date: "2025-12-24",
    branch: "All",
    menu: [
      { id: 3401, name: "Holiday Prime Rib", description: "Slow-roasted prime rib with rosemary jus.", price: 57.99 },
      { id: 3402, name: "Eggnog Bread Pudding", description: "Warm bread pudding with eggnog sauce.", price: 11.99 },
    ],
  },
  {
    name: "Independence Day",
    date: "2025-07-04",
    branch: "All",
    menu: [
      { id: 3501, name: "BBQ Sampler Platter", description: "Ribs, brisket, and grilled corn on the cob.", price: 39.99 },
      { id: 3502, name: "Patriotic Berry Tart", description: "Tart with strawberries, blueberries, and cream.", price: 8.99 },
    ],
  },
];

// Helper: get or create guest ID
function getGuestId() {
  let guestId = localStorage.getItem('guest_id');
  if (!guestId) {
    const newId = uuidv4();
    localStorage.setItem('guest_id', newId);
    return newId;
  }
  return guestId;
}

const Menu: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (user) {
      const stored = localStorage.getItem(`cart_${user.username}`);
      return stored ? JSON.parse(stored) : [];
    } else {
      const stored = localStorage.getItem('cart');
      return stored ? JSON.parse(stored) : [];
    }
  });
  const [orderMsg, setOrderMsg] = useState<string | null>(null);
  const [email, setEmail] = useState<string>("");
  const [orderId, setOrderId] = useState<string | null>(null);
  const [orderStatus, setOrderStatus] = useState<string | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<string>(branches[0]);

  // Save cart to localStorage on change
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.username}` , JSON.stringify(cart));
    } else {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart, user]);

  // Clear cart from localStorage on page refresh (if not logged in)
  useEffect(() => {
    if (!user) {
      window.addEventListener('beforeunload', () => {
        localStorage.removeItem('cart');
      });
      localStorage.removeItem('cart');
      setCart([]);
    } else {
      // On login, load user's cart
      const stored = localStorage.getItem(`cart_${user.username}`);
      setCart(stored ? JSON.parse(stored) : []);
    }
    return () => {
      window.removeEventListener('beforeunload', () => {
        localStorage.removeItem('cart');
      });
    };
  }, [user]);

  // On login, merge guest cart with user cart (only run once, not on every render)
  useEffect(() => {
    if (user) {
      let merged = false;
      // Prevent merging multiple times in a session
      if (!sessionStorage.getItem('cart_merged')) {
        const guestCart = localStorage.getItem('cart');
        const userCart = localStorage.getItem(`cart_${user.username}`);
        let mergedCart: CartItem[] = [];
        if (guestCart) {
          const guestItems: CartItem[] = JSON.parse(guestCart);
          if (userCart) {
            const userItems: CartItem[] = JSON.parse(userCart);
            const map = new Map<number, CartItem>();
            userItems.forEach(item => map.set(item.id, { ...item }));
            guestItems.forEach(item => {
              if (map.has(item.id)) {
                map.set(item.id, { ...item, quantity: map.get(item.id)!.quantity + item.quantity });
              } else {
                map.set(item.id, { ...item });
              }
            });
            mergedCart = Array.from(map.values());
          } else {
            mergedCart = guestItems;
          }
          localStorage.setItem(`cart_${user.username}`, JSON.stringify(mergedCart));
          localStorage.removeItem('cart');
          setCart(mergedCart);
          merged = true;
        } else if (userCart) {
          setCart(JSON.parse(userCart));
        } else {
          setCart([]);
        }
        if (merged) sessionStorage.setItem('cart_merged', '1');
      }
    } else {
      sessionStorage.removeItem('cart_merged');
    }
  }, [user]);

  const addToCart = (item: { id: number; name: string; price: number }) => {
    setCart(prev => {
      const found = prev.find(ci => ci.id === item.id);
      if (found) {
        return prev.map(ci => ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci);
      } else {
        return [...prev, { ...item, quantity: 1 }];
      }
    });
    setOrderMsg(null);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(ci => ci.id !== id));
  };

  const changeQty = (id: number, delta: number) => {
    setCart(prev => prev.map(ci => ci.id === id ? { ...ci, quantity: Math.max(1, ci.quantity + delta) } : ci));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleOrder = async () => {
    if (!email) {
      setOrderMsg('Please enter your email.');
      return;
    }
    if (!selectedBranch) {
      setOrderMsg('Please select a branch.');
      return;
    }
    if (cart.length === 0) {
      setOrderMsg('Your cart is empty.');
      return;
    }
    // Simulate order placement (frontend only)
    const newOrderId = 'ORD' + Math.floor(Math.random() * 100000);
    setOrderId(newOrderId);
    setOrderMsg('Order placed! Thank you for choosing Steakz.');
    setCart([]);
    setEmail("");
    setOrderStatus('Preparing');
    if (user) {
      localStorage.removeItem(`cart_${user.username}`);
    } else {
      localStorage.removeItem('cart');
    }
    // Simulate status updates
    setTimeout(() => setOrderStatus('Cooking'), 4000);
    setTimeout(() => setOrderStatus('Ready for Pickup'), 9000);
    setTimeout(() => setOrderStatus('Completed'), 14000);
    // Store last order in localStorage for chef based on branch
    if (selectedBranch === 'Steakz Downtown') {
      localStorage.setItem('lastOrderItems_SteakzDowntown', JSON.stringify(cart));
      localStorage.setItem('lastOrderTotal_SteakzDowntown', total.toFixed(2));
      localStorage.setItem('lastOrderId_SteakzDowntown', newOrderId);
      localStorage.setItem('lastOrderEmail_SteakzDowntown', email);
      localStorage.setItem('lastOrderBranch_SteakzDowntown', selectedBranch);
    } else if (selectedBranch === 'Steakz Riverside') {
      localStorage.setItem('lastOrderItems_SteakzRiverside', JSON.stringify(cart));
      localStorage.setItem('lastOrderTotal_SteakzRiverside', total.toFixed(2));
      localStorage.setItem('lastOrderId_SteakzRiverside', newOrderId);
      localStorage.setItem('lastOrderEmail_SteakzRiverside', email);
      localStorage.setItem('lastOrderBranch_SteakzRiverside', selectedBranch);
    } else if (selectedBranch === 'Steakz Uptown') {
      localStorage.setItem('lastOrderItems_SteakzUptown', JSON.stringify(cart));
      localStorage.setItem('lastOrderTotal_SteakzUptown', total.toFixed(2));
      localStorage.setItem('lastOrderId_SteakzUptown', newOrderId);
      localStorage.setItem('lastOrderEmail_SteakzUptown', email);
      localStorage.setItem('lastOrderBranch_SteakzUptown', selectedBranch);
    }
  };

  // Simulate order status updates
  useEffect(() => {
    if (!orderId) return;
    setOrderStatus('Preparing');
    const timer1 = setTimeout(() => setOrderStatus('Cooking'), 4000);
    const timer2 = setTimeout(() => setOrderStatus('Ready for Pickup'), 9000);
    const timer3 = setTimeout(() => setOrderStatus('Completed'), 14000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [orderId]);

  return (
    <div className="container">
      <div className="menu-hero">
        <h1 className="menu-title">Steakz Signature Menu</h1>
        <p className="menu-subtitle">Experience the finest cuts, global flavors, and chef-crafted sides in a luxurious setting.</p>
      </div>

      {/* Special Friday Menu Section */}
      <section className="menu-section">
        <h2 className="menu-section-title">Special Friday Menu</h2>
        <div className="menu-list-exotic">
          {fridaySpecials.map(item => {
            // Simulate stock for demo (in real app, fetch from backend)
            const stockKey = `stock_friday_special_${item.id}`;
            let platesLeft = 8;
            const storedStock = localStorage.getItem(stockKey);
            if (storedStock) {
              platesLeft = parseInt(storedStock, 10);
            } else {
              localStorage.setItem(stockKey, platesLeft.toString());
            }
            return (
              <div className="menu-card-exotic" key={item.id}>
                <div className="menu-card-content">
                  <h2 className="menu-item-name">{item.name} <span className="friday-badge">{item.badge}</span></h2>
                  <p className="menu-item-desc">{item.description}</p>
                  <div className="menu-meta">
                    <span className="menu-price">${item.price.toFixed(2)}</span>
                  </div>
                  <div style={{marginTop:8, fontWeight:600, color: platesLeft <= 2 ? '#b71c1c' : '#388e3c'}}>
                    Plates left today: <span style={{fontWeight:800}}>{platesLeft}</span> {platesLeft === 0 ? '(Out of Stock)' : platesLeft <= 2 ? '(Low Stock!)' : ''}
                  </div>
                  {!(user && user.role === 'MANAGER') && (
                    <button onClick={() => addToCart(item)} className="add-to-cart-btn">Add to Cart</button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ultra Exotic Menu Section */}
      <section className="menu-section">
        <h2 className="menu-section-title">Ultra Exotic Menu</h2>
        <div className="menu-list-exotic">
          <div className="menu-card-exotic" key={ultraExotic.id}>
            <div className="menu-card-content">
              <h2 className="menu-item-name">{ultraExotic.name} <span className="ultra-exotic-badge">Luxury</span></h2>
              <p className="menu-item-desc">{ultraExotic.description}</p>
              <div className="menu-meta">
                <span className="menu-price">${ultraExotic.price.toFixed(2)}</span>
              </div>
              {/* Ultra Exotic Stock Info */}
              {(() => {
                // Simulate stock for demo (in real app, fetch from backend)
                const stockKey = `stock_ultra_exotic_${ultraExotic.id}`;
                let platesLeft = 5;
                const storedStock = localStorage.getItem(stockKey);
                if (storedStock) {
                  platesLeft = parseInt(storedStock, 10);
                } else {
                  localStorage.setItem(stockKey, platesLeft.toString());
                }
                return (
                  <div style={{marginTop:8, fontWeight:600, color: platesLeft <= 2 ? '#b71c1c' : '#388e3c'}}>
                    Plates left today: <span style={{fontWeight:800}}>{platesLeft}</span> {platesLeft === 0 ? '(Out of Stock)' : platesLeft <= 2 ? '(Low Stock!)' : ''}
                  </div>
                );
              })()}
              {/* Show Add to Cart for non-manager, else nothing */}
              {!(user && user.role === 'MANAGER') && (
                <button onClick={() => addToCart(ultraExotic)} className="add-to-cart-btn">Add to Cart</button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Menu Section */}
      <div className="menu-list-exotic">
        {menuData.items.map((item) => {
          // Simulate sales data for demo (in real app, fetch from backend)
          let soldToday = 0;
          if (user && user.role === 'MANAGER') {
            // Try to get from localStorage, fallback to random for demo
            const salesKey = `sales_today_${item.id}`;
            const stored = localStorage.getItem(salesKey);
            if (stored) {
              soldToday = parseInt(stored, 10);
            } else {
              soldToday = Math.floor(Math.random() * 7); // 0-6 plates
              localStorage.setItem(salesKey, soldToday.toString());
            }
          }
          return (
            <div className="menu-card-exotic" key={item.id}>
              <div className="menu-card-content">
                <h2 className="menu-item-name">{item.name}</h2>
                <p className="menu-item-desc">{item.description}</p>
                <div className="menu-meta">
                  <span className="menu-price">${item.price.toFixed(2)}</span>
                  {item.bestseller && <span className="bestseller">Bestseller</span>}
                </div>
                {user && user.role === 'MANAGER' ? (
                  <div style={{marginTop:12}}>
                    <div style={{fontWeight:600, color:'#1976d2'}}>Sold Today: <span style={{color:'#b71c1c'}}>{soldToday}</span></div>
                    <div style={{marginTop:6, fontWeight:600, color: soldToday < 3 ? '#b71c1c' : '#388e3c'}}>
                      {soldToday < 3 ? 'Recommendation: Drop from menu' : 'Recommendation: Keep on menu'}
                    </div>
                  </div>
                ) : (
                  <button onClick={() => addToCart(item)} className="add-to-cart-btn">Add to Cart</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {/* Hide cart section for MANAGER */}
      {!(user && user.role === 'MANAGER') && (
        <div className="cart-section">
          <h2>Your Cart</h2>
          {!user ? (
            <>
              <div className="cart-empty" style={{color:'#b71c1c', fontWeight:600, textAlign:'center', marginBottom:16}}>
                Please <a href="/login" style={{color:'#1976d2', textDecoration:'underline'}}>log in</a> to place an order.
              </div>
              {cart.length > 0 && (
                <div style={{background:'#f6f8fa', borderRadius:10, padding:16, marginBottom:12, boxShadow:'0 1px 6px #1976d222'}}>
                  <div style={{fontWeight:600, color:'#1976d2', marginBottom:8}}>Your Selected Items:</div>
                  <ul style={{listStyle:'none', padding:0, margin:0}}>
                    {cart.map(item => (
                      <li key={item.id} style={{marginBottom:6, color:'#222'}}>
                        <span style={{fontWeight:500}}>{item.name}</span> x{item.quantity} <span style={{color:'#1976d2'}}>${(item.price * item.quantity).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{marginTop:8, fontWeight:600}}>Total: <span style={{color:'#1976d2'}}>${total.toFixed(2)}</span></div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Branch selection dropdown */}
              <div style={{ marginBottom: 16 }}>
                <label htmlFor="order-branch" style={{ fontWeight: 600, color: '#1976d2', display: 'block', marginBottom: 6 }}>Choose Branch</label>
                <select
                  id="order-branch"
                  value={selectedBranch}
                  onChange={e => setSelectedBranch(e.target.value)}
                  style={{ width: '100%', maxWidth: 340, padding: 10, borderRadius: 8, border: '1.5px solid #e0e0e0', fontSize: '1rem', marginBottom: 8 }}
                  required
                >
                  {branches.map((b, idx) => (
                    <option key={idx} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              {/* Email input for order */}
              <div style={{ marginBottom: 16 }}>
                <label htmlFor="order-email" style={{ fontWeight: 600, color: '#1976d2', display: 'block', marginBottom: 6 }}>Email Address</label>
                <input
                  id="order-email"
                  type="email"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    setOrderMsg(null); // Clear error message on any change
                    localStorage.setItem('order_email', e.target.value);
                  }}
                  placeholder="Enter your email to receive your order confirmation"
                  style={{ width: '100%', maxWidth: 340, padding: 10, borderRadius: 8, border: '1.5px solid #e0e0e0', fontSize: '1rem', marginBottom: 8 }}
                  required
                />
              </div>
              {cart.length === 0 && orderMsg && (
                <div className="order-msg">{orderMsg}</div>
              )}
              {cart.length === 0 && orderStatus && (
                <div className="order-status" style={{marginTop:8, fontWeight:600, color:'#2e7d32'}}>
                  Status: {orderStatus}
                </div>
              )}
              {cart.length === 0 ? <div className="cart-empty">Cart is empty.</div> : (
                <table className="cart-table">
                  <thead>
                    <tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th><th></th></tr>
                  </thead>
                  <tbody>
                    {cart.map(item => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>
                          <button onClick={() => changeQty(item.id, -1)} disabled={item.quantity === 1}>-</button>
                          <span style={{margin:'0 8px'}}>{item.quantity}</span>
                          <button onClick={() => changeQty(item.id, 1)}>+</button>
                        </td>
                        <td>${item.price.toFixed(2)}</td>
                        <td>${(item.price * item.quantity).toFixed(2)}</td>
                        <td><button onClick={() => removeFromCart(item.id)} style={{color:'#b71c1c'}}>Remove</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <div className="cart-total-row">
                <span className="cart-total-label">Total:</span>
                <span className="cart-total-value">${total.toFixed(2)}</span>
              </div>
              <button className="order-btn" onClick={handleOrder} disabled={cart.length === 0 || !email || !user}>Order</button>
              {orderMsg && <div className="order-msg">{orderMsg}</div>}
              {orderId && (
                <div className="order-tracking premium-bg" style={{marginTop:24,padding:'1.5rem',borderRadius:16,boxShadow:'0 2px 12px #7b3f0022',border:'1.5px solid #e0e0e0',maxWidth:400}}>
                  <h3 style={{color:'#7b3f00',fontWeight:800,marginBottom:10}}>Order Tracking</h3>
                  <div style={{fontWeight:600}}>Order ID: <span style={{color:'#3949ab'}}>{orderId}</span></div>
                  <div style={{marginTop:8,fontWeight:600}}>Status: <span style={{color:'#2e7d32'}}>{orderStatus}</span></div>
                  <div style={{marginTop:16}}>
                    <div style={{fontWeight:600, marginBottom:6}}>Order Details:</div>
                    <ul style={{listStyle:'none',padding:0,margin:0}}>
                      {orderId && (
                        <li style={{color:'#888',fontSize:'0.98rem',marginBottom:4}}><b>Email:</b> {localStorage.getItem('lastOrderEmail') || email}</li>
                      )}
                      {orderId && (
                        <>
                          {JSON.parse(localStorage.getItem('lastOrderItems') || '[]').map((item: any, idx: number) => (
                            <li key={idx} style={{marginBottom:4}}>
                              <span style={{fontWeight:500}}>{item.name}</span> x{item.quantity} <span style={{color:'#1976d2'}}>${(item.price * item.quantity).toFixed(2)}</span>
                            </li>
                          ))}
                          <li style={{marginTop:8,fontWeight:600}}>Total: <span style={{color:'#1976d2'}}>${localStorage.getItem('lastOrderTotal') || '0.00'}</span></li>
                        </>
                      )}
                    </ul>
                  </div>
                  <div style={{marginTop:12,color:'#888',fontSize:'0.98rem'}}>Refresh the page to place a new order.</div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Special Event Menus Section (only for CHEF and MANAGER) */}
      {(user && (user.role === 'CHEF' || user.role === 'MANAGER')) && (
        <section className="menu-section">
          <h2 className="menu-section-title">Special Event Menus</h2>
          <div className="menu-list-exotic">
            {specialEvents.filter(e => new Date(e.date || '') >= new Date('2025-06-20')).map(event => (
              <div className="menu-card-exotic" key={event.name}>
                <div className="menu-card-content">
                  <h2 className="menu-item-name">{event.name} <span className="ultra-exotic-badge">{event.branch}</span></h2>
                  <div style={{color:'#888',fontWeight:600,marginBottom:8}}>Date: {event.date}</div>
                  <ul style={{paddingLeft:18,marginBottom:0}}>
                    {(event.menu || []).map(item => (
                      <li key={item.id} style={{marginBottom:6}}>
                        <span style={{fontWeight:600}}>{item.name}</span> - ${item.price.toFixed(2)}
                        <div style={{fontSize:'0.98em',color:'#555'}}>{item.description}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Menu;
