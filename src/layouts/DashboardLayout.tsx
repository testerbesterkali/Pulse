import { Sidebar } from "@/shared/components/Sidebar";
import { TopNav, ContentHeader } from "@/shared/components/DashboardHeader";

interface DashboardLayoutProps {
    children: React.ReactNode;
    title?: string;
    description?: string;
    showHeader?: boolean;
    activeId?: string;
    onNavigate?: (id: string) => void;
    primaryAction?: {
        label: string;
        icon: React.ElementType;
        onClick?: () => void;
    };
}

export default function DashboardLayout({
    children,
    title,
    description,
    showHeader = true,
    activeId,
    onNavigate,
    primaryAction
}: DashboardLayoutProps) {
    return (
        <div className="flex min-h-screen bg-background font-sans selection:bg-primary/20">
            <Sidebar activeId={activeId} onSelect={onNavigate} />
            <main className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
                <TopNav />
                <div className="flex-1 pb-12">
                    {showHeader && title && (
                        <ContentHeader
                            title={title}
                            description={description}
                            primaryAction={primaryAction}
                        />
                    )}
                    <div className="px-8">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}
