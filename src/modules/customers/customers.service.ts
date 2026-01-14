import { ConflictError, NotFoundError } from "../../shared/errors";
import { ICustomerRepository } from "./customers.repository";
import { Customer } from "./customers.types";
import { customerSchemaDto, updateCustomerSchemaDto } from "./customers.validation";

export class CustomerService {
    constructor (private readonly customerRespo: ICustomerRepository) {}

    async findById(id: string): Promise<Customer> {
        const customer = await this.customerRespo.FindCustomerById(id);
        if (!customer) {
            throw new NotFoundError(`Not Found a customer with this ID: ${id}`);
        }

        return customer;
    }

    async createCustomer(dto: customerSchemaDto): Promise<Customer> {
        const toCreate: Customer = {
            name: dto.name,
            email: dto.email ?? null,
            phone: dto.phone,
            isActive: true,
        }

        const customer = await this.customerRespo.CreateCustomer(toCreate);
        if (!customer) {
            throw new ConflictError(`Failed to create a new Customer`);
        }

        return customer;
    }

    async findAll (page = 1, limit = 10): Promise<{ customers: Customer[], page: number, limit: number }> {
        const p = Math.max(1, Math.floor(page));
        const l = Math.max(1, Math.floor(limit));

        const customers: Customer[] = await this.customerRespo.FindAllCustomers(p, l) ?? [];

        return { customers, page: p, limit: l };
    }

    async updateCustomer (id: string, dto: updateCustomerSchemaDto): Promise<Customer> {
        const existing = await this.customerRespo.FindCustomerById(id);
        if (!existing) {
            throw new NotFoundError(`Not Found a customer with this ID: ${id}`);
        }

        const toUpdate: Customer = {
            name: dto.name ?? existing.name,
            email: dto.email ?? existing.email,
            phone: dto.phone ?? existing.phone,
            isActive: true
        };

        const updated = await this.customerRespo.UpdateCustomer(id, toUpdate);
        if (!updated) {
            throw new ConflictError(`Failed to update Customer with ID: ${id}`);
        }

        return updated;
    }

    async removeCustomer(id: string): Promise<string> {
        const customer = await this.customerRespo.FindCustomerById(id);
        if(!customer) {
            throw new NotFoundError(`Not Found any with this Id: ${id}`);
        }

        await this.customerRespo.RemoveCustomer(customer.id!);
        return `${customer.name} is successfully been removed`;
    }
}