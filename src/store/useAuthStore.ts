import { create } from "zustand";
import api from "../services/api";

interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    register: (name: string, email: string, password: string, role: string) => Promise<boolean>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: null,
    loading: false,

    login: async (email, password) => {
        try {
            set({ loading: true });
            const res = await api.post("/auth/login", { email, password });
            set({ user: res.data.user, token: res.data.token, loading: false });
            return true;
        } catch (err) {
            console.error("Erro no login:", err);
            set({ loading: false });
            return false;
        }
    },

    register: async (name, email, password, role) => {
        try {
            set({ loading: true });
            await api.post("/auth/register", { name, email, password, role });
            set({ loading: false });
            return true;
        } catch (err) {
            console.error("Erro no registro:", err);
            set({ loading: false });
            return false;
        }
    },

    logout: () => set({ user: null, token: null }),
}));
