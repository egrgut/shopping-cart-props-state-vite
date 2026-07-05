import { Component } from "react";
import type { SelectedCartItem} from "./types";



type CartSummaryClassProps = {
  total: number;
  itemsCount: number;
  selectedProducts: SelectedCartItem[];
};

class CartSummaryClass extends Component<CartSummaryClassProps> {
  render() {
    const { total, itemsCount, selectedProducts } = this.props;

    return (
      <section className="cart-summary cart-summary--class">
        <p className="component-label">Class component</p>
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
}

export default CartSummaryClass;
