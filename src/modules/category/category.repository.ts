import { Category } from "./category.type";

export interface ICategoryRepository {
    CreateCategory(category: Category): Promise<Category>;
    FindCategory(id: string): Promise<Category>;
    FetchCategoris(page: string, limit: string): Promise<Category[]>;
    UpdateCategory(id: string, category: Category): Promise<Category>;
    RemoveCategory(id: string): Promise<string>;
}