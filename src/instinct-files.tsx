import React, { useState } from 'react';

export function CopyButton({ text, label, variant }: { text: string; label: string; variant?: string }) {
    const [done, setDone] = useState(false);
    return (
        <button
            type="button"
            className={`p2-btn-sm${variant === 'secondary' ? ' is-secondary' : ''}`}
            onClick={() => {
                try {
                    navigator.clipboard.writeText(text);
                    setDone(true);
                    setTimeout(() => setDone(false), 1600);
                } catch (e) {
                    /* clipboard blocked */
                }
            }}
        >
            {done ? '✓' : label}
        </button>
    );
}

export function FileRouter({ children }: { children?: React.ReactNode }) {
    return <>{children}</>;
}
