import { ICategoryRepository } from "./category.repository";
import { Category } from "./category.type";
import { createCategoryDto, updateCategoryDto } from "./category.validation";
import { BadRequestError, NotFoundError } from "../../shared/errors";

export class CategoryService {
    constructor (private readonly categoryRepo: ICategoryRepository) {}

    async create(dto: createCategoryDto): Promise<Category> {
        if (!dto.name && !dto.slug) {
            throw new BadRequestError("Category name or slug is required");
        }
        const base = (dto.slug || dto.name).toString();
        const slug = base
            .toLowerCase()
            .trim()
            .replace(/[\s_]+/g, "-")
            .replace(/[^a-z0-9-]/g, "")
            .replace(/-+/g, "-")
            .replace(/^-|-$/g, "");
        (dto as any).slug = slug;
        const category = await this.categoryRepo.CreateCategory(dto as Category);
        if (!category) {
            throw new BadRequestError(`Failed to create new category`);
        }
        return category
    }
    async find(id: string): Promise<Category> {
        const category = await this.categoryRepo.FindCategory(id);
        if (!category) {
            throw new NotFoundError(`Not Found any category with this ID: ${id}`);
        }

        return category;
    }

    async fetch(dto: {}): Promise<Category[]> {
        const { page = "1", limit = "10" } = dto as any;
        const categories = await this.categoryRepo.FetchCategoris(page, limit);
        if (!categories || categories.length === 0) {
            throw new NotFoundError(`Not Found any category with this`);
        }

        return categories;
    }

    async update(id: string, dto: updateCategoryDto): Promise<Category> {
        const category = await this.categoryRepo.FindCategory(id);
        if (!category) {
            throw new NotFoundError(`Not Found any category with this ID: ${id}`);
        }

        const updateCategory: Category = {
            id: category.id,
            name: dto.name || category.name,
            slug: dto.slug || category.slug,
            description: dto.description || category.description,
            updatedAt: new Date(),
        }

        return await this.categoryRepo.UpdateCategory(category.id!.toString(), updateCategory)
    }

    async remove(id: string): Promise<string> {
        const removed = await this.categoryRepo.RemoveCategory(id);
        if (!removed) {
            throw new NotFoundError(`Not Found any category with this ID: ${id}`);
        }

        return `Successfully removed category with ID: ${id}`;
    }
}