import type {Product} from "./types";

type ProductCardFunctionProps = {
    product: Product;
    quantity: number;
    onIncrease: (id: number) => void;
    onDecrease: (id: number) => void;
};

function ProductCardFunction({
                                 product,
                                 quantity,
                                 onIncrease,
                                 onDecrease,
                             }: ProductCardFunctionProps) {
    const productTotal = product.price * quantity;

    return (
        <article className="product-card">
            <p className="component-label">Functional component</p>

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

export default ProductCardFunction;
