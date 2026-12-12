import { create } from "zustand";

export type ToastType = "success" | "error" | "info";

interface Toast {
    id: number;
    message: string;
    type: ToastType;
    duration: number;
    isExiting: boolean;
}

interface ToastState {
    toasts: Toast[];
    addToast: (message: string, type?: ToastType, duration?: number) => void;
    removeToast: (id: number) => void;
    dismissToast: (id: number) => void;
}

const MAX_TOASTS = 3;
const EXIT_DURATION = 250;

let nextId = 0;

const timers = new Map<number, ReturnType<typeof setTimeout>>();

export const useToastStore = create<ToastState>((set, get) => ({
    toasts: [],

    addToast: (message, type = "info", duration = 5000) => {
        const id = ++nextId;

        set((state) => ({
            toasts: [
                ...state.toasts.slice(-(MAX_TOASTS - 1)),
                {
                    id,
                    message,
                    type,
                    duration,
                    isExiting: false
                }
            ]
        }));

        timers.set(
            id,
            setTimeout(() => {
                get().dismissToast(id);
            }, duration)
        );
    },

    dismissToast: (id) => {
        const toast = get().toasts.find((toast) => toast.id === id);

        if (!toast || toast.isExiting) return;

        const timer = timers.get(id);
        if (timer) {
            clearTimeout(timer);
            timers.delete(id);
        }

        set((state) => ({
            toasts: state.toasts.map((toast) =>
                toast.id === id
                    ? { ...toast, isExiting: true }
                    : toast
            )
        }));

        setTimeout(() => {
            get().removeToast(id);
        }, EXIT_DURATION);
    },

    removeToast: (id) => {
        const timer = timers.get(id);
        if (timer) {
            clearTimeout(timer);
            timers.delete(id);
        }

        set((state) => ({
            toasts: state.toasts.filter((toast) => toast.id !== id)
        }));
    }
}));