export interface Ihomework {
    idhomework: number;
    nameHomework: string; // <-- H Mayúscula
    descriptionHomework: string; // <-- H Mayúscula
    dateDelivery: string;
    points: number;
}
export interface IhomeworkResponse {
    data: Ihomework; 
    message: string;
}
