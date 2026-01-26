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