export interface ProductResponseDto {
    id: number;
    productId: number;
    productName: string;
    quantity: number;
    description: string;
    currentPrice: number;
    minPrice: number;
    maxPrice: number;
    categoryId: number;
    categoryName: string;
}