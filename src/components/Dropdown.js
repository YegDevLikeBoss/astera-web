import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

export default function Dropdown({
    trigger,          // render prop
    children,
    closeOnInsideClick = false,
}) {
    const [open, setOpen] = useState(false);

    const triggerRef = useRef(null);
    const dropdownRef = useRef(null);

    // 🔒 клик вне
    useEffect(() => {
        function handleClick(e) {
            if (!open) return;

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target) &&
                !triggerRef.current.contains(e.target)
            ) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClick);
        document.addEventListener("scroll", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, [open]);

    // 📍 позиционирование
    const [style, setStyle] = useState({});

    useEffect(() => {
        if (!open || !triggerRef.current) return;

        const rect = triggerRef.current.getBoundingClientRect();

        setStyle({
            position: "absolute",
            top: rect.bottom + window.scrollY,
            left: rect.left + window.scrollX,
            zIndex: 1000,
        });
    }, [open]);

    // 🔘 toggle
    const toggle = () => setOpen((v) => !v);

    // 🧠 обработка клика внутри
    function handleInsideClick(e) {
        if (closeOnInsideClick) {
            setOpen(false);
        }
    }

    return (
        <>
            <div ref={triggerRef} onClick={toggle}>
                {trigger({ open })}
            </div>

            {open &&
                createPortal(
                    <div
                        ref={dropdownRef}
                        style={style}
                        onClick={handleInsideClick}
                    >
                        {children}
                    </div>,
                    document.body
                )}
        </>
    );
}