// hooks/use-auth.tsx
"use client";

import {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
} from "react";
import {
  onAuthStateChanged,
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

// Mock User interface, compatible with Firebase User
interface MockUser {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
    emailVerified: boolean;
    isAnonymous: boolean;
    providerData: any[];
    // Add any other properties from Firebase User that you use
    [key: string]: any;
}

interface AuthContextType {
  user: User | MockUser | null;
  loading: boolean;
  signUpWithEmail: (email: string, pass: string) => Promise<any>;
  signInWithEmail: (email: string, pass: string) => Promise<any>;
  signInWithGoogle: () => Promise<any>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUser: MockUser = {
  uid: "mock-user-123",
  email: "admin@example.com",
  displayName: "Admin User",
  photoURL: "https://placehold.co/100x100.png",
  emailVerified: true,
  isAnonymous: false,
  providerData: [],
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | MockUser | null>(mockUser);
  const [loading, setLoading] = useState(false);

  // The original Firebase auth logic is commented out to enable mock user mode.
  // To re-enable Firebase authentication, uncomment this useEffect block
  // and set the initial state of user to null and loading to true.
  /*
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  */

  const signUpWithEmail = async (email: string, pass: string) => {
    console.log("Mock sign up with email:", email);
    return Promise.resolve();
  };

  const signInWithEmail = async (email: string, pass: string) => {
    console.log("Mock sign in with email:", email);
    return Promise.resolve();
  };
  
  const signInWithGoogle = async () => {
    console.log("Mock sign in with Google");
    return Promise.resolve();
  };

  const logout = async () => {
    console.log("Mock logout");
    setUser(null);
    return Promise.resolve();
  };

  const value = {
    user,
    loading,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    logout,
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
