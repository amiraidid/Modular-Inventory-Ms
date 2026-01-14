import { CustomerService } from "./customers.service";
import { Request, Response } from "express";

export class CustomerController {
    constructor (private readonly customerService: CustomerService) {}

    findCustomer = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }
        const customer = await this.customerService.findById(id);
        res.status(200).json({ message: 'Successfully Fetched', customer})
    }

    createCustomer = async(req: Request, res: Response) => {
        const { name, email, phone } = req.body;
        if (!name || !email || !phone) {
            return res.status(404).json({ message: 'Fill all required fields' })
        }
        const customer = await this.customerService.createCustomer(req.body)
        res.status(200).json({ message: 'You have successfully created a customer', customer})
    }

    findAll = async(req: Request, res: Response) => {
        const { page, limit } = req.query;
        
        const parseNumber = (v: unknown): number | undefined => {
            if (typeof v === 'string') {
                const n = Number(v);
                return Number.isNaN(n) ? undefined : n;
            }
            if (Array.isArray(v) && v.length > 0 && typeof v[0] === 'string') {
                const n = Number(v[0]);
                return Number.isNaN(n) ? undefined : n;
            }
            return undefined;
        };

        const pageNum = parseNumber(page);
        const limitNum = parseNumber(limit);

        const customers = await this.customerService.findAll(pageNum, limitNum)
        res.status(200).json({ message: 'Successfully fetched Customers', customers })
    }

    updateCustomer = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }

        const customer = await this.customerService.updateCustomer(id, req.body);
        res.status(200).json({ message: 'Successfully updated', customer })
    }

    removeCustomer = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }

        await this.customerService.removeCustomer(id);
        res.status(200).json({ message: `${id} is successfully been removed` })
    }
}