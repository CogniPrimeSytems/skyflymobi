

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
// import {
//   onAuthStateChanged,
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   signOut,
//   GoogleAuthProvider,
//   signInWithPopup,
// } from "firebase/auth";
// import { auth } from "@/lib/firebase";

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
    // Use mock user instead of live auth
    try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            setUser(null);
        }
    } catch(error) {
        console.error("Failed to parse user from localStorage", error);
        setUser(null);
    }
    setLoading(false);

    // const unsubscribe = onAuthStateChanged(auth, (user) => {
    //   setUser(user);
    //   setLoading(false);
    // });

    // return () => unsubscribe();
  }, []);

  const signUpWithEmail = async (email: string, pass: string, displayName?: string) => {
    console.log("Mock sign up with:", email, displayName);
    const newUser = createMockUser(email, displayName);
    localStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
    return Promise.resolve();
  };

  const signInWithEmail = async (email: string, pass: string) => {
     console.log("Mock sign in with:", email);
    const newUser = createMockUser(email);
    localStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
    return Promise.resolve();
  };
  
  const signInWithGoogle = async () => {
    console.log("Mock sign in with Google");
    const newUser = createMockUser('google.user@example.com', 'Google User');
    localStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
    return Promise.resolve();
  };

  const logout = async () => {
    console.log("Mock logout");
    localStorage.removeItem('user');
    setUser(null);
    return Promise.resolve();
  };
  
  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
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
