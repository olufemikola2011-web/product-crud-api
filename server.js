
const express =require('express'); 

const app = express();

const PORT = 3006;

// Middleware
app.use(express.json());

// 10 Sample Products
let products = [
    { id: 1, name: "Laptop", price: 450000, description: "A powerful laptop for programming and office work.", category: "Electronics",brand: "Dell",color: "Silver",image: "laptop.jpg",features: ["16GB RAM", "512GB SSD", "Intel i7 Processor"],specifications: { weight: "1.5kg", dimensions: "14 x 9 x 0.7 inches", batteryLife: "10 hours" } },
    { id: 2, name: "Smartphone", price: 250000, description: "A modern smartphone with excellent camera quality.", category: "Electronics",brand: "Apple",color: "Black",image: "smartphone.jpg",features: ["128GB Storage", "12MP Camera", "iOS"],specifications: { weight: "0.174kg", dimensions: "5.78 x 2.82 x 0.29 inches", batteryLife: "18 hours" } },
    { id: 3, name: "Headphones", price: 35000, description: "Wireless headphones with clear sound and noise reduction.", category: "Electronics",brand: "Sony",color: "White",image: "headphones.jpg",features: ["Bluetooth 5.0", "30-hour Battery Life", "Noise Cancellation"],specifications: { weight: "0.2kg", dimensions: "7 x 5 x 2 inches", batteryLife: "30 hours" } },
    { id: 4, name: "Keyboard", price: 18000, description: "A comfortable keyboard for everyday typing.", category: "Electronics",brand: "Logitech",color: "Black",image: "keyboard.jpg",features: ["Mechanical Switches", "RGB Backlighting", "Compact Design"],specifications: { weight: "1kg", dimensions: "17 x 5 x 1 inches", batteryLife: "2 years" } },
    { id: 5, name: "Mouse", price: 12000, description: "An optical computer mouse with smooth navigation.", category: "Electronics",brand: "Logitech",color: "Black",image: "mouse.jpg",features: ["Wireless Connectivity", "Ergonomic Design", "Long Battery Life"],specifications: { weight: "0.1kg", dimensions: "3 x 2 x 1 inches", batteryLife: "1 year" } },
    { id: 6, name: "Monitor", price: 150000, description: "A high-resolution monitor for work and entertainment.", category: "Electronics",brand: "Samsung",color: "Black",image: "monitor.jpg",features: ["4K Resolution", "HDR Support", "FreeSync Technology"],specifications: { weight: "2.5kg", dimensions: "24 x 14 x 8 inches", batteryLife: "5 years" } },
    { id: 7, name: "Printer", price: 95000, description: "A reliable printer for home and office documents.", category: "Electronics",brand: "HP",color: "White",image: "printer.jpg",features: ["Laser Printing", "Duplex Scanning", "Mobile Connectivity"],specifications: { weight: "3kg", dimensions: "20 x 15 x 10 inches", batteryLife: null } },
    { id: 8, name: "Flash Drive", price: 10000, description: "A portable USB storage device for transferring files.", category: "Electronics",brand: "Kingston",color: "Black",image: "flashdrive.jpg",features: ["USB 3.0 Interface", "High-Speed Data Transfer", "Durable Construction"] },
    { id: 9, name: "Power Bank", price: 28000, description: "A rechargeable power bank for charging mobile devices.", category: "Electronics",brand: "Anker",color: "Black",image: "powerbank.jpg",features: ["High-Capacity Battery", "Fast Charging", "Multiple Port Support"] },
    { id: 10, name: "Router", price: 65000, description: "A wireless router for reliable internet connectivity.", category: "Electronics",brand: "Netgear",color: "White",image: "router.jpg",features: ["Wi-Fi 6 Technology", "Mesh Networking", "Parental Controls"] }
];

// 1. CREATE PRODUCT
app.post('/products', (req, res) => {
    const { name, price, description, category, brand, color, image, features, specifications } = req.body;

    if (!name || price === undefined || !description || !category ||
        typeof price !== 'number' || price <= 0) {
        return res.status(400).json({
            message: "Provide a valid name, positive price, description and category"
        });
    }

    const newProducts = {
        id: Math.max(0, ...products.map(p => p.id)) + 1,
        name,
        price,
        description,
        category,
        brand,
        color,
        image,
        features,
        specifications: {
            weight: req.body.specifications?.weight || null,
            dimensions: req.body.specifications?.dimensions || null,
            batteryLife: req.body.specifications?.batteryLife || null
        }   
    };

    products.push(newProducts);

    res.status(201).json({
        message: "Product created successfully",
        product: newProducts
    });
});

// 2. GET ALL PRODUCTS
app.get('/products', (req, res) => {
    res.status(200).json({
        message: "All products retrieved successfully",
        products
    });
});

// 3. GET PRODUCT BY ID
app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const products = products.find(p => p.id === id);

    if (!products) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json({
        message: "Product retrieved successfully",
        product: products
    });
});

// 4. UPDATE PRODUCT
app.put('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description, category, brand, color, image, features, specifications } = req.body;

    if (!name || !description || price === undefined || !category ||
        typeof price !== 'number' || price <= 0) {
        return res.status(400).json({
            message: "Provide a valid name, positive price, description and category"
        });
    }

    products.name = name;
    products.price = price;
    products.description = description;
    products.category = category;
    products.brand = brand;
    products.color = color;
    products.image = image;
    products.features = features;
    products.specifications = {
        weight: req.body.specifications?.weight || null,
        dimensions: req.body.specifications?.dimensions || null,
        batteryLife: req.body.specifications?.batteryLife || null
    };
    res.status(200).json({
        message: "Product updated successfully",
        product: products
    });
});

// 5. DELETE PRODUCT
app.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const productsIndex = products.findIndex(p => p.id === id);

    if (productsIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productsIndex, 1);

    res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct[0]
    });
});

// HOME ROUTE
app.get('/', (req, res) => {
    res.send('Welcome to Product CRUD API');
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});       