import { db } from '@/lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export interface RegistrationData {
    uid: string;
    firstName: string;
    middleName?: string;
    surname: string;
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
    userType: 'Patron' | 'Supporter';
    package: 'monthly';
    paymentMethod: 'bank' | 'momo' | 'emali' | 'instacash';
    amountPaid: number;
    createdAt: any;
}

export const saveRegistrationData = async (data: Omit<RegistrationData, 'createdAt'>) => {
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
};
