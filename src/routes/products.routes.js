import { Router } from 'express';
import { Product } from '../models/products.model.js';

const router = Router();

//MIDDLEWARE

const getProduct = async (req, res, next) => {
    let product;
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ message: 'ID de producto inválido' });
    }
    try {
        product = await Product.findById(req.params.id);
        if (product == null) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
    } catch (error) {
        return res.status(500).json({ message: 'Error al buscar el producto', error });
    }
    req.product = product;
    next();
}



//* Obtener todos los productos
router.get('/products', async (req, res) => {
    try {
        const products = await Product.find();
        console.log('GET ALL', products);

        if (products.length === 0) {
            return res.status(204).json({ message: 'No hay productos disponibles' });
        }
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los productos', error });
    }
});


//* Crear un nuevo producto
router.post('/products', async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        const savedProduct = await newProduct.save();
        console.log('POST', savedProduct);
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: 'Error al crear el producto', error });
    }
});

//* Obtener un producto por ID
router.get('/products/:id', getProduct, (req, res) => {
    console.log('GET ID', req.product);
    res.json(req.product);
});

//* Actualizar un producto por ID
router.put('/products/:id', getProduct, async (req, res) => {
    Object.assign(req.product, req.body);
    try {
        const updatedProduct = await req.product.save();
        console.log('PUT', updatedProduct);
        res.json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: 'Error al actualizar el producto', error });
    }
});

//* PATCH - Actualizar parcialmente un producto por ID
router.patch('/products/:id', getProduct, async (req, res) => {
    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({ message: 'Debe enviar al menos un campo para actualizar' });
    }
    Object.assign(req.product, req.body);
    try {
        const updatedProduct = await req.product.save();
        console.log('PATCH', updatedProduct);
        res.json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: 'Error al actualizar el producto', error });
    }
});



//* Eliminar un producto por ID
router.delete('/products/:id', getProduct, async (req, res) => {
    try {
        await req.product.deleteOne();
        console.log('DELETE', req.product);
        res.json({ message: 'Producto eliminado' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el producto', error });
    }
});

export default router;


