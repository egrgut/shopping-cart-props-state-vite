import { useState } from 'react'
import type {CartState} from "./types.ts";
import {products} from "./products.ts";
import ProductCardFunction from "./ProductCardFunction.tsx";
import CartSummaryFunction from "./CartSummaryFunction.tsx";
import ProductCardClass from "./ProductCardClass.tsx";
import CartSummaryClass from "./CartSummaryClass.tsx";


function createInitialCart(): CartState {
  return products.reduce<CartState>((cart, product) => {
    cart[product.id] = 0;
    return cart;
  }, {});
}
function calculateTotal(cart: CartState): number {
  return products.reduce((sum, product) => {
    return sum + product.price * cart[product.id];
  }, 0);
}

function calculateItemsCount(cart: CartState): number {
  return products.reduce((sum, product) => {
    return sum + cart[product.id];
  }, 0);
}

function getSelectedProducts(cart: CartState) {
  return products
      .filter((product) => cart[product.id] > 0)
      .map((product) => ({
        product,
        quantity: cart[product.id],
      }));
}

function App() {
  const [functionCart, setFunctionCart] = useState<CartState>(createInitialCart);
  const [classCart, setClassCart] = useState<CartState>(createInitialCart);

  const handleFunctionIncrease = (id: number) => {
    setFunctionCart((currentCart) => ({
      ...currentCart,
      [id]: (currentCart[id] ?? 0) + 1,
    }));
  };

  const handleFunctionDecrease = (id: number) => {
    setFunctionCart((currentCart) => ({
      ...currentCart,
      [id]: Math.max((currentCart[id] ?? 0) - 1, 0),
    }));
  };

  const handleClassIncrease = (id: number) => {
    setClassCart((currentCart) => ({
      ...currentCart,
      [id]: (currentCart[id] ?? 0) + 1,
    }));
  };

  const handleClassDecrease = (id: number) => {
    setClassCart((currentCart) => ({
      ...currentCart,
      [id]: Math.max((currentCart[id] ?? 0) - 1, 0),
    }));
  };

  const handleClearFunctionCart = () => {
    setFunctionCart(createInitialCart());
  };

  const handleClearClassCart = () => {
    setClassCart(createInitialCart());
  };

  const functionTotal = calculateTotal(functionCart);
  const functionItemsCount = calculateItemsCount(functionCart);
  const classTotal = calculateTotal(classCart);
  const classItemsCount = calculateItemsCount(classCart);
  const selectedFunctionProducts = getSelectedProducts(functionCart);
  const selectedClassProducts = getSelectedProducts(classCart);

  return (
      <main className="page">
        <header className="page-header">
          <p className="page-label">React + TypeScript</p>
          <h1>Shopping cart</h1>
          <p>
            The page shows two independent carts: one is built with functional
            components, the other is built with class components.
          </p>
        </header>

        <section className="demo-section">
          <h2>Functional components</h2>

          <div className="products">
            {products.map((product) => (
                <ProductCardFunction
                    key={product.id}
                    product={product}
                    quantity={functionCart[product.id]}
                    onIncrease={handleFunctionIncrease}
                    onDecrease={handleFunctionDecrease}
                />
            ))}
          </div>

          <CartSummaryFunction
              total={functionTotal}
              itemsCount={functionItemsCount}
              selectedProducts={selectedFunctionProducts}
          />

          <button
              className="clear-button"
              type="button"
              onClick={handleClearFunctionCart}
          >
            Clear functional cart
          </button>
        </section>

        <section className="demo-section">
          <h2>Class components</h2>

          <div className="products">
            {products.map((product) => (
                <ProductCardClass
                    key={product.id}
                    product={product}
                    quantity={classCart[product.id]}
                    onIncrease={handleClassIncrease}
                    onDecrease={handleClassDecrease}
                />
            ))}
          </div>

          <CartSummaryClass
              total={classTotal}
              itemsCount={classItemsCount}
              selectedProducts={selectedClassProducts}
          />

          <button
              className="clear-button"
              type="button"
              onClick={handleClearClassCart}
          >
            Clear class cart
          </button>
        </section>
      </main>
  );
}

export default App;