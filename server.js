const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const products = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Keyboard', price: 75 },
    { id: 3, name: 'Mouse', price: 25 },
];

app.get('/products', (req, res) => {
    res.json(products);
});

app.post('/cart', (req, res) => {
    const { productId, quantity } = req.body;
    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).send('Product not found');
    }

    const totalPrice = product.price * quantity;
    res.json({ totalPrice });
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
