import { cn } from "@/lib/utils";
import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
}

export function Section({ className, children, ...props }: SectionProps) {
    return (
        <section
            className={cn(
                "py-16 md:py-24", // Generous luxury spacing
                className
            )}
            {...props}
        >
            {children}
        </section>
    );
}
