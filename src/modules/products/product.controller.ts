import { ProductService } from "./product.service";
import { Request, Response } from "express";

export class ProductController {
    constructor (private readonly productService: ProductService) {}

    create = async(req: Request, res: Response) => {
        const product = await this.productService.create(req.body);
        res.status(201).json({ message: 'Successfully created a new Product', product})
    }

    findOne = async(req: Request, res: Response) => {
        const { id } = req.params;
        
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }

        const product = await this.productService.findProduct(id)
        res.status(200).json({ message: 'Successfully Fetched', product });
    }

    findProducts = async(req: Request, res: Response) => {
        const page = String(req.query.page ?? '1');
        const limit = String(req.query.limit ?? '10');

        const products = await this.productService.fetchProducts(page, limit);
        res.status(200).json({ message: 'Successfully Fetched Products', products });
    }

    updateProduct = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }

        const product = await this.productService.updateProduct(id, req.body);
        res.status(200).json({ message: 'Successfully Updated', product });
    }

    removeProduct = async(req: Request, res: Response) => {
        const { id } = req.params;
        
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }

        await this.productService.removeProduct(id)
        res.status(200).json({ message: 'Successfully Deleted'});
    }

    assignSupplier = async(req: Request, res: Response) => {
        const { supplierId, productId } = req.body;
        if (!supplierId || !productId) {
            return res.status(400).json({ message: "Provide both supplierId and ProductId" })
        }

        const product = await this.productService.addSupplierToProduct(productId, supplierId);
        res.status(200).json({ message: "successfully assigned Supplier to Product", product })
    }

}