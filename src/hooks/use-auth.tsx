

// hooks/use-auth.tsx
"use client";

import {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
} from "react";
import type { User } from "firebase/auth";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

// Helper to create a mock user
const createMockUser = (email: string, displayName?: string): User => {
    const isAdmin = email === 'admin@example.com';
    return {
        uid: `mock-user-id-${email}`,
        email: email,
        displayName: displayName || (isAdmin ? 'Admin User' : 'New User'),
        photoURL: 'https://placehold.co/100x100.png',
        emailVerified: true,
        isAnonymous: false,
        metadata: {},
        providerData: [],
        providerId: 'password',
        tenantId: null,
        refreshToken: 'mock-refresh-token',
        delete: async () => {},
        getIdToken: async () => `mock-id-token-for-${email}`,
        getIdTokenResult: async () => ({
            token: `mock-id-token-for-${email}`,
            expirationTime: '',
            authTime: '',
            issuedAtTime: '',
            signInProvider: null,
            signInSecondFactor: null,
            claims: {},
        }),
        reload: async () => {},
        toJSON: () => ({}),
    }
};


interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUpWithEmail: (email: string, pass: string, displayName?: string) => Promise<any>;
  signInWithEmail: (email: string, pass: string) => Promise<any>;
  signInWithGoogle: () => Promise<any>;
  logout: () => Promise<void>;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signUpWithEmail = async (email: string, pass: string, displayName?: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    if (userCredential.user && displayName) {
      await updateProfile(userCredential.user, { displayName });
      // Manually update the user object to reflect the new display name immediately
      const updatedUser = { ...userCredential.user, displayName };
      setUser(updatedUser);
      // Also update the auth object to have the latest user info
      await userCredential.user.reload();
    }
    return userCredential;
  };

  const signInWithEmail = async (email: string, pass: string) => {
    return signInWithEmailAndPassword(auth, email, pass);
  };
  
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider);
  };

  const logout = async () => {
    return signOut(auth);
  };
  
  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    // You might want to update the user profile in Firebase Auth here as well
    if (auth.currentUser) {
        updateProfile(auth.currentUser, {
            displayName: updatedUser.displayName,
            photoURL: updatedUser.photoURL,
        });
    }
  }

  const value = {
    user,
    loading,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
