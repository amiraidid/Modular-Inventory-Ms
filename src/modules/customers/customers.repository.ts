import { Customer } from "./customers.types";

export interface ICustomerRepository {
    FindCustomerById(id: string): Promise<Customer>;
    CreateCustomer(customer: Customer): Promise<Customer>;
    FindAllCustomers(page: number, limit: number): Promise<Customer[]>;
    UpdateCustomer(id: string, customer: Customer): Promise<Customer>;
    RemoveCustomer(id: string): Promise<string>;
}