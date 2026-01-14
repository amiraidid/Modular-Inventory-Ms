import { CategoryService } from "./category.service";
import { Request, Response } from "express";

export class CategoryController {
    constructor (private readonly categoryService: CategoryService) {}

    findCategory = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }

        const category = await this.categoryService.find(id);
        res.status(200).json({ message: 'Successfully Fetched', category })
    }

    createCategory = async(req: Request, res: Response) => {
        const { name, slug } = req.body;
        if (!name || !slug) {
            return res.status(400).json({ message: 'Fill all required fields' })
        }

        const category = await this.categoryService.create(req.body)
        res.status(201).json({ message: 'You have successfully created a category', category })
    }

    findAll = async(req: Request, res: Response) => {
        const toStr = (v: unknown): string | undefined => {
            if (typeof v === 'string') return v;
            if (Array.isArray(v) && v.length > 0 && typeof v[0] === 'string') return v[0];
            return undefined;
        }

        const page = toStr(req.query.page) || '1';
        const limit = toStr(req.query.limit) || '10';

        const categories = await this.categoryService.fetch({ page, limit })
        res.status(200).json({ message: 'Successfully fetched Categories', categories })
    }

    updateCategory = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }

        const category = await this.categoryService.update(id, req.body);
        res.status(200).json({ message: 'Successfully updated', category })
    }

    removeCategory = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }

        await this.categoryService.remove(id);
        res.status(200).json({ message: `${id} is successfully been removed` })
    }

}