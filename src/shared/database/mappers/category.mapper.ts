import { Category } from "../../../modules/category/category.type"

type Raw = {
	id?: string;
	name: string;
	slug: string;
	description?: string | null;
	products?: any[];
	createdAt: Date;
	updatedAt: Date;
}

export function CategoryRepositoryMapper(raw: Raw): Category {
	return {
		id: raw.id,
		name: raw.name,
		slug: raw.slug,
		description: raw.description ?? undefined,
		products: raw.products ?? [],
		createdAt: raw.createdAt,
		updatedAt: raw.updatedAt,
	}
}