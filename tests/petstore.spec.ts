import { test, expect } from '@playwright/test';
import { PetStore } from '../pages/petstore';

test.describe('Petstore API CRUD Operations', () => {

    let petStore: PetStore;
    let petId: number;

    test.beforeEach(async ({ request }) => {

         const response = await request.get('/pet/findByStatus', {
        params: {
            status: 'available'
        }
    });
        petStore = new PetStore(request);
    });

    test('Create, Read, Update and Delete Pet', async () => {

        
        // 1. CREATE - POST
       

        const petName = `TestPet_${Date.now()}`;

        const petData = {
            id: Date.now(),
            name: petName,
            category: {
                id: 1,
                name: 'Dogs'
            },
            photoUrls: [
                'https://example.com/dog.jpg'
            ],
            tags: [
                {
                    id: 1,
                    name: 'test'
                }
            ],
            status: 'available'
        };

        const createResponse = await petStore.createPet(petData);

        expect(createResponse.status()).toBe(200);

        const createdPet = await createResponse.json();

        petId = createdPet.id;

        expect(createdPet.name).toBe(petName);

        console.log('Created Pet ID:', petId);
        console.log('Created Pet Name:', createdPet.name);


       
        // 2. READ - GET
     

        const getResponse = await petStore.getPetById(petId);

        expect(getResponse.status()).toBe(200);

        const retrievedPet = await getResponse.json();

        expect(retrievedPet.id).toBe(petId);
        expect(retrievedPet.name).toBe(petName);

        console.log('Retrieved Pet:', retrievedPet);


       
        // 3. UPDATE - PUT
       

        const updatedPetName = `${petName}_Updated`;

        const updatedPetData = {
            ...createdPet,
            name: updatedPetName
        };

        const updateResponse =
            await petStore.updatePet(updatedPetData);

        expect(updateResponse.status()).toBe(200);

        const updatedPet = await updateResponse.json();

        expect(updatedPet.id).toBe(petId);
        expect(updatedPet.name).toBe(updatedPetName);

        console.log('Updated Pet Name:', updatedPet.name);


       
        // 4. DELETE - DELETE
       

        const deleteResponse =
            await petStore.deletePet(petId);

        expect(deleteResponse.status()).toBe(200);

        console.log('Deleted Pet ID:', petId);


     
        // 5. CONFIRM DELETION - GET
       

        const getDeletedResponse =
            await petStore.getPetById(petId);

        expect(getDeletedResponse.status()).toBe(404);

        console.log('Pet successfully deleted');
    });
});