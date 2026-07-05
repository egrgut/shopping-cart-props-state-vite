import {Component} from "react";
import type {Product} from "./types";

type ProductCardClassProps = {
    product: Product;
    quantity: number;
    onIncrease: (id: number) => void;
    onDecrease: (id: number) => void;
};

class ProductCardClass extends Component<ProductCardClassProps> {
    render() {
        const {product, quantity, onIncrease, onDecrease} = this.props;
        const productTotal = product.price * quantity;

        return (
            <article className="product-card product-card--class">
                <p className="component-label">Class component</p>

                <div>
                    <h3>{product.title}</h3>
                    <p className="product-card__price">Price: ${product.price}</p>
                    <p className="product-card__total">Product total: ${productTotal}</p>
                </div>

                <div className="product-card__controls">
                    <button
                        type="button"
                        onClick={() => onDecrease(product.id)}
                        disabled={quantity === 0}
                    >
                        -
                    </button>

                    <span>{quantity}</span>

                    <button type="button" onClick={() => onIncrease(product.id)}>
                        +
                    </button>
                </div>
            </article>
        );
    }
}

export default ProductCardClass;
