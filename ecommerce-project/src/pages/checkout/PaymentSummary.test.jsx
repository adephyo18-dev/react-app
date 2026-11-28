import { it, expect, describe, vi, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import userEvent from '@testing-library/user-event'
import axios from 'axios'
import { PaymentSummary } from './PaymentSummary'

vi.mock('axios');

describe('PaymentSummary component', () => {

    let orderSummary;
    let loadCart;

    beforeEach(() => {
        orderSummary = {
            totalItems: 1,
            productCostCents: 799,
            shippingCostCents: 0,
            totalCostBeforeTaxCents: 799,
            taxCents: 80,
            totalCostCents: 879
        };
        loadCart = vi.fn();
    });


    it('displays the payment summary correctly', async () => {
        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={orderSummary} loadCart={loadCart} />
            </MemoryRouter>
        );
        const totalItems = screen.getByText('Items (1):');
        const itemAndSubtotalCosts = screen.getAllByText('$7.99');
        const shippingCost = screen.getByText('$0.00');
        const tax = screen.getByText('$0.80');
        const totalCost = screen.getByText('$8.79');

        expect(totalItems).toBeInTheDocument();
        expect(itemAndSubtotalCosts).toHaveLength(2);
        expect(shippingCost).toBeInTheDocument();
        expect(tax).toBeInTheDocument();
        expect(totalCost).toBeInTheDocument();

        const user = userEvent.setup();
        const placeOrderButton = screen.getByTestId('place-order-button');
        await user.click(placeOrderButton);

        expect(axios.post).toHaveBeenCalledWith('/api/orders');
        expect(loadCart).toHaveBeenCalled();
    });
});

