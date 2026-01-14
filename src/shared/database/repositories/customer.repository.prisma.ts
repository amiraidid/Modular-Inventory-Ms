import { ICustomerRepository } from "../../../modules/customers/customers.repository";
import { Customer } from "../../../modules/customers/customers.types";
import { ConflictError, NotFoundError } from "../../errors";
import { CustomerMapperPersistence } from "../mappers/customer.mapper";
import { prisma } from "../prisma";

export class CustomerRepositoryPrisma implements ICustomerRepository {
    async FindCustomerById(id: string): Promise<Customer> {
        const customer = await prisma.customer.findUnique({
            where: { id },
        });
        if (!customer) {
            throw new NotFoundError(`Customer with id ${id} not found`);
        }

        return CustomerMapperPersistence(customer)
    }


    async CreateCustomer(customer: Customer): Promise<Customer> {
      const c = await prisma.customer.create({
        data: {
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            isActive: true,
        },
      }); 
      if (!c) {
        throw new ConflictError(`Failed to create a customer`);
      }
      return CustomerMapperPersistence(c);
    }

    async FindAllCustomers(page: number, limit: number): Promise<Customer[]> {
      const take = Math.max(1, limit);
      const skip = Math.max(0, (Math.max(1, page) - 1) * take);

      const customers = await prisma.customer.findMany({
        skip,
        take,
        where: { isActive: true },
      });

      return customers.map(CustomerMapperPersistence);
    }

    async UpdateCustomer(id: string, customer: Customer): Promise<Customer> {
      const c = await prisma.customer.update({
        where: { id },
        data: {
          name: customer.name,
          email: customer.email,
          phone: customer.phone
        }
      })

      return CustomerMapperPersistence(c)
    }

    async RemoveCustomer(id: string): Promise<string> {
      const c = await prisma.customer.delete({
        where: { id },
      })
      return `${c.name} is successfully been removed`;
    }
}