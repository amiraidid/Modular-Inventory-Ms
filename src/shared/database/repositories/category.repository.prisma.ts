import { ICategoryRepository } from "../../../modules/category/category.repository";
import { Category } from "../../../modules/category/category.type";
import { BadRequestError, NotFoundError } from "../../errors";
import { CategoryRepositoryMapper } from "../mappers/category.mapper";
import { prisma } from "../prisma";

export class CategoryRepositoryPrisma implements ICategoryRepository {
    async CreateCategory(category: Category): Promise<Category> {
        const c = await prisma.category.create({
            data: {
                name: category.name,
                slug: category.slug,
                description: category.description ?? null,
            }
        })

        if (!c) {
            throw new BadRequestError('Failed to create category')
        }

        return CategoryRepositoryMapper(c);
    }

    async FindCategory(id: string): Promise<Category> {
        const category = await prisma.category.findUnique({
            where: { id },
        });

        if (!category) {
            throw new NotFoundError(`Not Found any category with this ${id}`);
        }

        return CategoryRepositoryMapper(category);
    }

    async FetchCategoris(page: string, limit: string): Promise<Category[]> {
        const pageNum = Math.max(1, parseInt(page, 10) || 1);
        const limitNum = Math.max(1, parseInt(limit, 10) || 10);

        const categories = await prisma.category.findMany({
            skip: (pageNum - 1) * limitNum,
            take: limitNum,
        });

        if (!categories || categories.length <= 0) {
            throw new NotFoundError('Not Found any Categories');
        }

        return categories.map(c => CategoryRepositoryMapper(c));
    }

    async UpdateCategory(id: string, category: Category): Promise<Category> {
        const updated = await prisma.category.update({
            where: { id },
            data: {
                name: category.name,
                slug: category.slug,
                ...(category.description !== undefined ? { description: category.description } : {}),
            }
        });

        if (!updated) {
            throw new NotFoundError(`Not Found any category with this ${id}`);
        }

        return CategoryRepositoryMapper(updated);
    }

    async RemoveCategory(id: string): Promise<string> {
        const category = await prisma.category.findUnique({
            where: { id },
        });

        if (!category) {
            throw new NotFoundError(`Not Found any category with this ${id}`);
        }

        await prisma.category.delete({ where: { id } });

        return id;
    }
    
}