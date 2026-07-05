import type { SelectedCartItem} from "./types";



type CartSummaryFunctionProps = {
  total: number;
  itemsCount: number;
  selectedProducts: SelectedCartItem[];
};

function CartSummaryFunction({
  total,
  itemsCount,
  selectedProducts,
}: CartSummaryFunctionProps) {
  return (
    <section className="cart-summary">
      <p className="component-label">Functional component</p>
      <h3>Cart summary</h3>
      {selectedProducts.length > 0 && (
        <ul className="cart-summary__items">
          {selectedProducts.map(({ product, quantity }) => (
            <li key={product.id}>
              <span>{product.title}</span>
              <strong>{quantity}</strong>
            </li>
          ))}
        </ul>
      )}
      <p>Items in cart: {itemsCount}</p>
      <p>Total: ${total}</p>
    </section>
  );
}

export default CartSummaryFunction;
