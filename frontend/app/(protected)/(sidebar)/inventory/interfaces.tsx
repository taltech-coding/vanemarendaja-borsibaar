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

export interface ProductForm {
  name: string;
  description: string;
  categoryId: string;
  currentPrice: string;
  minPrice: string;
  maxPrice: string;
  initialQuantity: string;
  notes: string;
}

export interface CategoryForm {
  name: string;
  dynamicPricing: boolean;
}

export interface FormData {
  quantity: string;
  notes: string;
  referenceId: string;
}
