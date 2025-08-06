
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

// Mock user for development
const mockUser: User = {
  uid: 'mock-user-id',
  email: 'admin@example.com',
  displayName: 'Admin User',
  photoURL: 'https://placehold.co/100x100.png',
  emailVerified: true,
  isAnonymous: false,
  metadata: {},
  providerData: [],
  // Add other required User properties with mock values
  providerId: 'password',
  tenantId: null,
  refreshToken: 'mock-refresh-token',
  delete: async () => {},
  getIdToken: async () => 'mock-id-token',
  getIdTokenResult: async () => ({
    token: 'mock-id-token',
    expirationTime: '',
    authTime: '',
    issuedAtTime: '',
    signInProvider: null,
    signInSecondFactor: null,
    claims: {},
  }),
  reload: async () => {},
  toJSON: () => ({}),
};

const mockUserCredential = {
    user: mockUser,
    providerId: 'password',
    operationType: 'signIn',
} as const;


interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUpWithEmail: (email: string, pass: string, displayName?: string) => Promise<{ user: User }>;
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
    // Use mock user instead of live auth for testing
    // setUser(mockUser);
    setLoading(false);

    // const unsubscribe = onAuthStateChanged(auth, (user) => {
    //   setUser(user);
    //   setLoading(false);
    // });

    // return () => unsubscribe();
  }, []);

  const signUpWithEmail = async (email: string, pass: string, displayName?: string) => {
    console.log("Mock sign up with:", email, displayName);
    const newMockUser = { 
        ...mockUser, 
        uid: `mock-uid-${Date.now()}`,
        email: email, 
        displayName: displayName || 'New User' 
    };
    setUser(newMockUser);
    return Promise.resolve({ user: newMockUser });
  };

  const signInWithEmail = async (email: string, pass: string) => {
     console.log("Mock sign in with:", email);
     const loggedInUser = { ...mockUser, email };
     if (email === 'admin@example.com') {
         setUser({ ...mockUser, email: 'admin@example.com', displayName: 'Admin User' });
     } else {
        setUser({ ...mockUser, email, displayName: 'Test User' });
     }
    return Promise.resolve({user: loggedInUser});
  };
  
  const signInWithGoogle = async () => {
    console.log("Mock sign in with Google");
    setUser({ ...mockUser, email: 'google.user@example.com', displayName: 'Google User'});
    return Promise.resolve({user: mockUser});
  };

  const logout = async () => {
    console.log("Mock logout");
    setUser(null);
    return Promise.resolve();
  };

  const updateUser = (updatedUser: User) => {
    if(user && user.uid === updatedUser.uid) {
        setUser(updatedUser);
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
