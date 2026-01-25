export interface InventoryResponseDto {
    id: number;
    organizationId: number;
    productId: number;
    productName: string;
    quantity: number;
    unitPrice: number;
    description: string;
    basePrice: number;
    minPrice: number;
    maxPrice: number;
    updatedAt: string;
}