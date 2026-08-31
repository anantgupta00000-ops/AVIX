import { useEffect, useState } from "react";

const categories = ["All Products", "Earbuds", "Headphones", "Speakers", "Smart Watches", "Gaming", "Accessories"];
const apiBase = import.meta.env.VITE_API_URL || "/api";

function money(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

function App() {
  const [page, setPage] = useState(window.location.hash.slice(2) || "home");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(getCart);
  const [category, setCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const onHashChange = () => setPage(window.location.hash.slice(2) || "home");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    fetch(`${apiBase}/products`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || "Unable to load products");
        setProducts(data.data);
      })
      .catch((reason) => setError(reason.message))
      .finally(() => setLoading(false));
  }, []);

  function navigate(target) {
    window.location.hash = target === "home" ? "" : `#/${target}`;
  }

  function addToCart(product, goToCart = false) {
    const next = [...cart];
    const existing = next.find((item) => String(item.id) === String(product._id));
    if (existing) existing.quantity += 1;
    else next.push({ id: product._id, name: product.name, category: product.category, price: product.price, image: product.image, quantity: 1 });
    setCart(next);
    localStorage.setItem("cart", JSON.stringify(next));
    if (goToCart) navigate("cart");
  }

  function changeQuantity(id, delta) {
    const next = cart.map((item) => String(item.id) === String(id) ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item);
    setCart(next);
    localStorage.setItem("cart", JSON.stringify(next));
  }

  function removeItem(id) {
    const next = cart.filter((item) => String(item.id) !== String(id));
    setCart(next);
    localStorage.setItem("cart", JSON.stringify(next));
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "All Products" || product.category === category;
    return matchesCategory && `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase());
  });

  return <>
    <Header page={page} count={cart.reduce((sum, item) => sum + item.quantity, 0)} navigate={navigate} search={search} setSearch={setSearch} />
    {page === "home" && <Home products={products.slice(0, 8)} addToCart={addToCart} navigate={navigate} />}
    {page === "products" && <Products products={filteredProducts} loading={loading} error={error} category={category} setCategory={setCategory} addToCart={addToCart} />}
    {page === "cart" && <Cart cart={cart} changeQuantity={changeQuantity} removeItem={removeItem} navigate={navigate} />}
    {page === "checkout" && <Checkout cart={cart} navigate={navigate} />}
    {page === "about" && <Info title="More Than Just Audio." text="We make discovering stylish, reliable audio and lifestyle products simple, exciting and affordable." />}
    {page === "services" && <Info title="Services Made For You." text="From product discovery to order assistance, we keep every step clear and convenient." />}
    {page === "contact" && <Info title="Let's Talk Together." text="Reach us at 7042412263 or avnikgupta16@gmail.com for product and order assistance." />}
    <Footer navigate={navigate} />
  </>;
}

function Header({ page, count, navigate, search, setSearch }) {
  return <header className="site-header"><a className="brand" href="#" onClick={() => navigate("home")}>My Website</a><nav>{["home", "about", "services", "products"].map((item) => <a className={page === item ? "active" : ""} href={`#/${item}`} key={item}>{item[0].toUpperCase() + item.slice(1)}</a>)}</nav><div className="header-actions"><input value={search} onChange={(event) => { setSearch(event.target.value); navigate("products"); }} placeholder="Search products..." aria-label="Search products" /><a className="cart-link" href="#/cart" aria-label="Shopping cart">🛒 <b>{count}</b></a></div></header>;
}

function Home({ products, addToCart, navigate }) {
  return <main><section className="hero"><div><span>PREMIUM AUDIO COLLECTION</span><h1>Sound that fits<br /><strong>your lifestyle.</strong></h1><p>Discover carefully selected earbuds, headphones and modern essentials.</p><button onClick={() => navigate("products")}>Explore Products</button></div><div className="hero-orbit">♫</div></section><section className="section"><div className="section-heading"><span>CURATED FOR YOU</span><h2>Our Collection</h2></div><div className="product-grid">{products.map((product) => <ProductCard key={product._id} product={product} addToCart={addToCart} />)}</div></section></main>;
}

function Products({ products, loading, error, category, setCategory, addToCart }) {
  return <main><section className="page-hero"><span>OUR COLLECTION</span><h1>Find Your <strong>Perfect Product.</strong></h1><p>Explore 240 products across audio, gaming, smart gadgets and accessories.</p></section><section className="section"><div className="filter-bar">{categories.map((item) => <button className={category === item ? "selected" : ""} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div>{error && <p className="notice">{error}. Start the backend and configure MongoDB.</p>}{loading ? <p className="notice">Loading products...</p> : <><p className="result-count">{products.length} Products</p><div className="product-grid">{products.map((product) => <ProductCard key={product._id} product={product} addToCart={addToCart} />)}</div>{!products.length && <p className="notice">No Products Found</p>}</>}</section></main>;
}

function ProductCard({ product, addToCart }) {
  return <article className="product-card"><img src={product.image} alt={product.name} onError={(event) => { event.currentTarget.src = "/poster.png"; }} /><div><span className="tag">{product.category}</span><h3>{product.name}</h3><p className="rating">★★★★★ <small>{Number(product.rating).toFixed(1)}</small></p><strong className="price">{money(product.price)}</strong> <del>{money(product.oldPrice)}</del><div className="card-actions"><button onClick={() => addToCart(product)}>Add to Cart</button><button onClick={() => addToCart(product, true)}>Buy Now</button></div></div></article>;
}

function Cart({ cart, changeQuantity, removeItem, navigate }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (!cart.length) return <main className="empty"><span>🛒</span><h1>Your Cart Is Empty</h1><p>Add something you love to get started.</p><button onClick={() => navigate("products")}>Continue Shopping</button></main>;
  return <main className="section cart-view"><div><span className="eyebrow">YOUR SELECTION</span><h1>Shopping <strong>Cart.</strong></h1>{cart.map((item) => <article className="cart-row" key={item.id}><img src={item.image} alt={item.name} /><div><h3>{item.name}</h3><p>{money(item.price)}</p></div><div className="quantity"><button onClick={() => changeQuantity(item.id, -1)}>-</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)}>+</button><b>{money(item.price * item.quantity)}</b><button onClick={() => removeItem(item.id)}>Remove</button></div></article>)}</div><aside className="summary"><h2>Order Summary</h2><p>Subtotal <b>{money(total)}</b></p><p>Shipping <b>{total >= 2000 ? "₹0" : "₹99"}</b></p><hr /><h3>Total <b>{money(total + (total >= 2000 ? 0 : 99))}</b></h3><button onClick={() => navigate("checkout")}>Proceed to Checkout</button></aside></main>;
}

function Checkout({ cart, navigate }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return <main className="empty"><span>SECURE CHECKOUT</span><h1>Complete Your <strong>Order.</strong></h1><p>{cart.length ? `Server-side validation will calculate your final amount from ${cart.length} cart item(s).` : "Your cart is empty."}</p><button onClick={() => cart.length ? (window.location.href = "/checkout.html") : navigate("products")}>{cart.length ? "Continue to Secure Payment" : "Continue Shopping"}</button><p className="notice">Razorpay opens only after the backend validates this cart. Total preview: {money(total)}</p></main>;
}

function Info({ title, text }) { return <main className="empty"><span>MY WEBSITE</span><h1>{title}</h1><p>{text}</p><a className="text-link" href="tel:7042412263">7042412263</a><a className="text-link" href="mailto:avnikgupta16@gmail.com">avnikgupta16@gmail.com</a></main>; }
function Footer({ navigate }) { return <footer><div><h2>My Website</h2><p>Premium audio products for modern lifestyles.</p></div><div><h3>Explore</h3><a href="#/products">Products</a><a href="#/cart">Shopping Cart</a><a href="#/contact">Contact</a></div><small>© 2026 My Website. All Rights Reserved.</small></footer>; }

export default App;
