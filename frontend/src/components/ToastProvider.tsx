import { useToastStore } from "../zustand/toast.store";
import styles from "./toast.module.scss";

const ToastProvider = () => {
    const toasts = useToastStore((state) => state.toasts);
    const dismissToast = useToastStore((state) => state.dismissToast);

    return (
        <div className={styles.toastContainer}>
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={[
                        styles.toast,
                        styles[`toast--${toast.type}`],
                        toast.isExiting ? styles.toastExit : styles.toastEnter
                    ].join(" ")}
                    role={toast.type === "error" ? "alert" : "status"}
                >
                    <div className={styles.toastContent}>
                        <span>{toast.message}</span>

                        <button
                            type="button"
                            onClick={() => dismissToast(toast.id)}
                            aria-label="Zamknij powiadomienie"
                        >
                            ×
                        </button>
                    </div>

                    <div className={styles.toastProgress}>
                        <div
                            className={styles.toastProgressBar}
                            style={{
                                animationDuration: `${toast.duration}ms`,
                                animationPlayState: toast.isExiting ? "paused" : "running"
                            }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ToastProvider;