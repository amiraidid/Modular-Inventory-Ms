export interface Category {
    id?: string | undefined;
    name: string;
    description?: string | undefined;
    slug: string;
    products?: any[] | undefined;
    createdAt?: Date | undefined;
    updatedAt?: Date | undefined;
}