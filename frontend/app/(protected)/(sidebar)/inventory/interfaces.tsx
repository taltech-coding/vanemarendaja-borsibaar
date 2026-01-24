export interface InventoryTransactionResponseDto {
  id: number;
  inventoryId: number;
  transactionType: string;
  quantityChange: number;
  quantityBefore: number;
  quantityAfter: number;
  referenceId?: string;
  notes?: string;
  createdBy: string;
  createdByName?: string;
  createdByEmail?: string;
  createdAt: string;
}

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

export interface Category {
  id: number;
  name: string;
  dynamicPricing: boolean;
}
