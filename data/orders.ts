import { Order, CartItem, User } from '../types';
import { mockProducts } from './products';
import { mockUsers } from './users';

// Helper to safely find a product and cast it to a CartItem
const createCartItem = (id: number, quantity: number): CartItem | null => {
    const product = mockProducts.find(p => p.id === id);
    if (product) {
        return { ...product, quantity };
    }
    return null;
};

// Find mock clients
const client1 = mockUsers.find(u => u.id === 'user-1');
const client2 = mockUsers.find(u => u.id === 'user-2');
const client3 = mockUsers.find(u => u.id === 'user-3');

if (!client1 || !client2 || !client3) {
    throw new Error("Mock client users not found. Check data/users.ts");
}

// Create items ensuring they are not null
const order1Items = [createCartItem(1, 1), createCartItem(5, 1)].filter(item => item !== null) as CartItem[];
const order2Items = [createCartItem(3, 1)].filter(item => item !== null) as CartItem[];
const order3Items = [createCartItem(4, 1), createCartItem(12, 1), createCartItem(18, 2)].filter(item => item !== null) as CartItem[];
const order4Items = [createCartItem(14, 1)].filter(item => item !== null) as CartItem[];


// Helper to calculate total from items
const calculateTotal = (items: CartItem[]): number => {
    return items.reduce((sum, item) => sum + (item.salePrice ?? item.price) * item.quantity, 0);
};

export const mockOrders: Order[] = [
  {
    id: 'BBK-2024-001',
    user: client1,
    date: '15/07/2024',
    status: 'Delivered',
    items: order1Items,
    total: calculateTotal(order1Items),
  },
  {
    id: 'BBK-2024-002',
    user: client2,
    date: '28/06/2024',
    status: 'Delivered',
    items: order2Items,
    total: calculateTotal(order2Items),
  },
  {
    id: 'BBK-2024-003',
    user: client1,
    date: '10/06/2024',
    status: 'Cancelled',
    items: order3Items,
    total: calculateTotal(order3Items),
  },
  {
    id: 'BBK-2024-004',
    user: client3,
    date: '02/05/2024',
    status: 'Shipped',
    items: order4Items,
    total: calculateTotal(order4Items),
  }
];
