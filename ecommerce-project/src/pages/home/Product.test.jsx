import { it, expect, describe, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axios from 'axios'
import { Product } from './Product'

vi.mock('axios');

let product;
let loadCart;

beforeEach(() => {
    product = {
        id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        image: "images/products/athletic-cotton-socks-6-pairs.jpg",
        name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
        rating: {
            stars: 4.5,
            count: 87
        },
        priceCents: 1090,
        keywords: ["socks", "sports", "apparel"]
    };

    loadCart = vi.fn();
});

describe('Product component', () => {
    it('displays the product element correctly', () => {
        // Implement test for rendering the Product component
        render(<Product product={product} loadCart={loadCart} />);
        const productElement = screen.getByText('Black and Gray Athletic Cotton Socks - 6 Pairs');
        expect(productElement).toBeInTheDocument();

        expect(screen.getByText('$10.90')).toBeInTheDocument();

        expect(screen.getByText('87')).toBeInTheDocument();

        expect(screen.getByTestId('product-image'))
            .toHaveAttribute('src', 'images/products/athletic-cotton-socks-6-pairs.jpg');

        expect(screen.getByTestId('product-rating-stars'))
            .toHaveAttribute('src', 'images/ratings/rating-45.png');

    });

    it('adds a product to the cart', async () => {
        render(<Product product={product} loadCart={loadCart} />);
        const user = userEvent.setup();
        const addToCartButton = screen.getByTestId('add-to-cart-button');
        await user.click(addToCartButton);
        expect(axios.post).toHaveBeenCalledWith('/api/cart-items', {
            productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity: 1
        });

        expect(loadCart).toHaveBeenCalled();
    });

    it('changes the product quantity', async () => {
        render(<Product product={product} loadCart={loadCart} />);
        const user = userEvent.setup();
        const quantitySelect = screen.getByTestId('product-quantity-select');
        await user.selectOptions(quantitySelect, '3');
        expect(quantitySelect.value).toBe('3');

        const addToCartButton = screen.getByTestId('add-to-cart-button');
        await user.click(addToCartButton);
        expect(axios.post).toHaveBeenCalledWith('/api/cart-items', {
            productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity: 3
        });
        expect(loadCart).toHaveBeenCalled();
    });
});