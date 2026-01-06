import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
    container?: boolean;
}

export default function Section({
    className,
    container = true,
    children,
    ...props
}: SectionProps) {
    return (
        <section className={cn("py-12 md:py-20", className)} {...props}>
            {container ? (
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {children}
                </div>
            ) : (
                children
            )}
        </section>
    );
}
