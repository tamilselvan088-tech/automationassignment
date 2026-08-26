import { APIRequestContext, APIResponse } from '@playwright/test';

export class PetStore {

    private request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    // Create Pet
    async createPet(petData: any): Promise<APIResponse> {
        return await this.request.post('pet', {
            data: petData
        });
    }

    // Get Pet by ID
    async getPetById(petId: number): Promise<APIResponse> {
        return await this.request.get(`pet/${petId}`);
    }

    // Update Pet
    async updatePet(petData: any): Promise<APIResponse> {
        return await this.request.put('pet', {
            data: petData
        });
    }

    // Delete Pet
    async deletePet(petId: number): Promise<APIResponse> {
        return await this.request.delete(`pet/${petId}`);
    }

    // Find Pets by Status
    async findPetsByStatus(status: string): Promise<APIResponse> {
        return await this.request.get('pet/findByStatus', {
            params: {
                status: status
            }
        });
    }
}