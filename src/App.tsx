import { useState, useEffect } from 'react';
import DashboardLayout from "@/layouts/DashboardLayout";
import { CreateScheduleCard } from "@/features/publishing/components/CreateScheduleCard";
import { CalendarGrid } from "@/features/publishing/components/CalendarGrid";
import { BrandOnboarding } from "@/features/brand-extraction/components/BrandOnboarding";
import { BrandDNAVisualizer } from "@/features/brand-extraction/components/BrandDNAVisualizer";
import { CompetitorDashboard } from "@/features/brand-extraction/components/CompetitorDashboard";
import { ContentGenerator } from "@/features/content-generation/components/ContentGenerator";
import { useAuthStore } from '@/shared/stores/auth-store';
import { useBrandStore } from '@/features/brand-extraction/stores/brand-store';
import { Loader2, Settings } from 'lucide-react';

function App() {
  const { profile, isLoading: authLoading } = useAuthStore();
  const { brands, fetchBrands, selectedBrandId, setSelectedBrand } = useBrandStore();
  const [currentTab, setCurrentTab] = useState('schedule');

  useEffect(() => {
    if (profile?.team_id) {
      fetchBrands(profile.team_id);
    }
  }, [profile?.team_id, fetchBrands]);

  // Set initial selected brand if available
  useEffect(() => {
    if (brands.length > 0 && !selectedBrandId) {
      setSelectedBrand(brands[0].id);
    }
  }, [brands, selectedBrandId, setSelectedBrand]);

  const selectedBrand = brands.find(b => b.id === selectedBrandId);

  if (authLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  // Phase 3 Flow: If no brands, show onboarding regardless of tab
  if (brands.length === 0) {
    return (
      <DashboardLayout
        title="Define your Brand DNA"
        description="Let's start by analyzing your brand's digital identity"
        activeId="home"
      >
        <BrandOnboarding />
      </DashboardLayout>
    );
  }

  const renderContent = () => {
    switch (currentTab) {
      case 'schedule':
        return (
          <div className="space-y-8">
            {selectedBrand?.dna_profile && (
              <BrandDNAVisualizer
                dna={selectedBrand.dna_profile}
                brandName={selectedBrand.name}
              />
            )}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 h-[calc(100vh-280px)]">
              <div className="xl:col-span-4 h-full">
                <CreateScheduleCard />
              </div>
              <div className="xl:col-span-8 h-full">
                <CalendarGrid />
              </div>
            </div>
          </div>
        );
      case 'projects':
        return <CompetitorDashboard />;
      case 'factory':
        return <ContentGenerator />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="w-20 h-20 bg-secondary rounded-3xl flex items-center justify-center mb-6">
              <Settings className="text-muted-foreground animate-pulse" size={40} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Section: {currentTab.charAt(0).toUpperCase() + currentTab.slice(1)}</h2>
            <p className="text-muted-foreground">This module is currently being optimized for your brand.</p>
          </div>
        );
    }
  };

  const getHeaderProps = () => {
    switch (currentTab) {
      case 'schedule':
        return {
          title: "Schedule",
          description: "Manage and track your scheduled uploads",
          primaryAction: {
            label: "Post Setting",
            icon: Settings,
            onClick: () => console.log("Post Setting clicked")
          }
        };
      case 'projects':
        return {
          title: "Competitive Intelligence",
          description: "Monitor market rivals and DNA benchmarking",
        };
      case 'factory':
        return {
          title: "Magic Studio",
          description: "Transform Brand DNA into high-conversion content",
        };
      default:
        return {
          title: currentTab.charAt(0).toUpperCase() + currentTab.slice(1),
          description: `Manage your ${currentTab}`,
        };
    }
  };

  const headerProps = getHeaderProps();

  return (
    <DashboardLayout
      {...headerProps}
      activeId={currentTab}
      onNavigate={setCurrentTab}
    >
      {renderContent()}
    </DashboardLayout>
  );
}

export default App;
