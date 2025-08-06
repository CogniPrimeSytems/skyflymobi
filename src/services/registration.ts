import { db } from '@/lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export interface RegistrationData {
    uid: string;
    firstName: string;
    middleName?: string;
    surname: string;
    gender: string;
    occupation: string;
    idType: 'id' | 'passport';
    idNumber: string;
    country: string;
    dob: Date;
    region: string;
    message?: string;
    communicationMethods: string[];
    whatsappNumber?: string;
    email?: string;
    smsNumber?: string;
    callNumber?: string;
    createdAt?: any;
}

export const saveRegistrationData = async (data: RegistrationData) => {
    // Mock implementation for testing
    console.log('Mock saving registration data for:', data.uid, data);
    return Promise.resolve();

    /*
    // Original implementation
    try {
        const docRef = doc(db, 'users', data.uid);
        await setDoc(docRef, {
            ...data,
            createdAt: serverTimestamp(),
        });
        console.log('Document written with ID: ', data.uid);
    } catch (e) {
        console.error('Error adding document: ', e);
        throw new Error('Could not save registration data.');
    }
    */
};
