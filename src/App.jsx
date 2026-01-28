import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5001/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>🍬 Sweet Shop</h1>
      <div>
        {products.map(p => (
          <div key={p._id}>
            <h2>{p.name}</h2>
            <p>Price: ₹{p.price}</p>
            <img src={p.image} alt={p.name} width={100} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
