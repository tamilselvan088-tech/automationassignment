import { test, expect } from '@playwright/test';

test.describe('Petstore API CRUD Operations', () => {

    let petId: number;
    let petName: string;

    test('Create, Read, Update and Delete Pet', async ({ request }) => {

        petId = Date.now();
        petName = `TestPet_${Date.now()}`;

        const createPetPayload = {
            id: petId,
            category: {
                id: 1,
                name: 'Dogs'
            },
            name: petName,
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

        const createResponse = await request.post(
            'https://petstore.swagger.io/v2/pet',
            {
                data: createPetPayload,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );


        expect(createResponse.status()).toBe(200);

        const createdPet = await createResponse.json();

        console.log('Created Pet:', createdPet);

        expect(createdPet.id).toBe(petId);
        expect(createdPet.name).toBe(petName);

        
        const getResponse = await request.get(
            `https://petstore.swagger.io/v2/pet/${petId}`
        );

    
        expect(getResponse.status()).toBe(200);

        const retrievedPet = await getResponse.json();

        console.log('Retrieved Pet:', retrievedPet);


        expect(retrievedPet.id).toBe(petId);
        expect(retrievedPet.name).toBe(petName);


        const updatedPetName = `UpdatedPet_${Date.now()}`;

        const updatePetPayload = {
            id: petId,
            category: {
                id: 1,
                name: 'Dogs'
            },
            name: updatedPetName,
            photoUrls: [
                'https://example.com/dog.jpg'
            ],
            tags: [
                {
                    id: 1,
                    name: 'updated'
                }
            ],
            status: 'available'
        };

        const updateResponse = await request.put(
            'https://petstore.swagger.io/v2/pet',
            {
                data: updatePetPayload,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

  
        expect(updateResponse.status()).toBe(200);

        const updatedPet = await updateResponse.json();

        console.log('Updated Pet:', updatedPet);

 
        expect(updatedPet.id).toBe(petId);
        expect(updatedPet.name).toBe(updatedPetName);


     
        const deleteResponse = await request.delete(
            `https://petstore.swagger.io/v2/pet/${petId}`
        );

        // Assert successful delete
        expect(deleteResponse.status()).toBe(200);

        console.log('Pet deleted successfully');


        const getDeletedResponse = await request.get(
            `https://petstore.swagger.io/v2/pet/${petId}`
        );

        console.log(
            'Get deleted pet status:',
            getDeletedResponse.status()
        );

        // Pet should no longer exist
        expect(getDeletedResponse.status()).toBe(404);
    });
});