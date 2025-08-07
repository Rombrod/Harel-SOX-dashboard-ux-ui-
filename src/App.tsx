import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";

// Enhanced components
import { EnhancedNavigation } from "./components/EnhancedNavigation";
import { EnhancedSidebar } from "./components/EnhancedSidebar";
import { ResizableContent } from "./components/ResizableContent";
import { EnhancedEntriesTable } from "./components/EnhancedEntriesTable";

// Original components
import { HeroPanel } from "./components/HeroPanel";
import { SummaryCards } from "./components/SummaryCards";
import { ITGCDashboard } from "./components/ITGCDashboard";
import { BusinessControlsDashboard } from "./components/BusinessControlsDashboard";
import { TestingCalendarSummary } from "./components/TestingCalendarSummary";
import { TestingCalendar } from "./components/TestingCalendar";

// Design alternatives
import { TabNavigation } from "./components/TabNavigation";
import { WidgetDashboard } from "./components/WidgetDashboard";
import { CommandDashboard } from "./components/CommandDashboard";
import { SplitPaneDashboard } from "./components/SplitPaneDashboard";
import { DesignSelector } from "./components/DesignSelector";

interface Control {
  id: string;
  name: string;
  type: string;
  owner: string;
  status: string;
  lastTested: string;
  nextTest: string;
  risk: string;
  frequency: string;
  description?: string;
}

export default function App() {
  const { t, i18n } = useTranslation();
  const [activeSection, setActiveSection] = useState("overview");
  const [currentDesign, setCurrentDesign] = useState("sidebar");
  const [selectedControl, setSelectedControl] = useState<Control | null>(null);

  useEffect(() => {
    document.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  const renderEnhancedSidebarDesign = () => {
    const renderContent = () => {
      switch (activeSection) {
        case "itgc":
          return <ITGCDashboard />;
        case "business":
          return <BusinessControlsDashboard />;
        case "testing":
          return <TestingCalendar />;
        case "risk":
          return (
            <div className="space-y-6">
              <div>
                <h1>{t('Risk_Assessment')}</h1>
                <p className="text-muted-foreground">
                  {t('Comprehensive_risk')}
                </p>
              </div>
              <div className="text-center py-12 text-muted-foreground">
                {t('Risk_dashboard_soon')}
              </div>
            </div>
          );
        case "reports":
          return (
            <div className="space-y-6">
              <div>
                <h1>{t('Compliance_Reports')}</h1>
                <p className="text-muted-foreground">
                  {t('Generate_download_reports')}
                </p>
              </div>
              <div className="text-center py-12 text-muted-foreground">
                {t('Reports_dashboard_soon')}
              </div>
            </div>
          );
        case "overview":
        default:
          return (
            <div className="space-y-8">
              <div className="space-y-2">
                <h1>{t('SOX_Compliance_Dashboard')}</h1>
                <p className="text-muted-foreground">
                  {t('Monitor_and_manage')}
                </p>
              </div>
              
              <HeroPanel />
              <SummaryCards />
              <TestingCalendarSummary />
              <EnhancedEntriesTable 
                onControlSelect={setSelectedControl}
                selectedControlId={selectedControl?.id}
              />
            </div>
          );
      }
    };

    return (
      <div className="flex h-screen">
        <EnhancedSidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        
        <div className="flex-1 flex flex-col">
          <ResizableContent 
            selectedControl={selectedControl}
            onControlSelect={setSelectedControl}
          >
            {renderContent()}
          </ResizableContent>
        </div>
      </div>
    );
  };

  const renderTabDesign = () => {
    const renderContent = () => {
      switch (activeSection) {
        case "itgc":
          return <ITGCDashboard />;
        case "business":
          return <BusinessControlsDashboard />;
        case "testing":
          return <TestingCalendar />;
        case "risk":
          return (
            <div className="space-y-6">
              <div>
                <h1>{t('Risk_Assessment')}</h1>
                <p className="text-muted-foreground">
                  {t('Comprehensive_risk')}
                </p>
              </div>
              <div className="text-center py-12 text-muted-foreground">
                {t('Risk_dashboard_soon')}
              </div>
            </div>
          );
        case "reports":
          return (
            <div className="space-y-6">
              <div>
                <h1>{t('Compliance_Reports')}</h1>
                <p className="text-muted-foreground">
                  {t('Generate_download_reports')}
                </p>
              </div>
              <div className="text-center py-12 text-muted-foreground">
                {t('Reports_dashboard_soon')}
              </div>
            </div>
          );
        case "overview":
        default:
          return (
            <div className="space-y-8">
              <div className="space-y-2">
                <h1>{t('SOX_Compliance_Dashboard')}</h1>
                <p className="text-muted-foreground">
                  {t('Monitor_and_manage')}
                </p>
              </div>
              
              <HeroPanel />
              <SummaryCards />
              <TestingCalendarSummary />
              <EnhancedEntriesTable 
                onControlSelect={setSelectedControl}
                selectedControlId={selectedControl?.id}
              />
            </div>
          );
      }
    };

    return (
      <div>
        <TabNavigation 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        
        <main className="p-8">
          {renderContent()}
        </main>
      </div>
    );
  };

  const renderDesign = () => {

    switch (currentDesign) {
      case "sidebar":
        return renderEnhancedSidebarDesign();
      case "tabs":
        return renderTabDesign();
      case "widgets":
        return (
          <main className="p-8">
            <WidgetDashboard activeSection={activeSection} />
          </main>
        );
      case "command":
        return (
          <main className="p-8">
            <CommandDashboard 
              activeSection={activeSection}
              onSectionChange={setActiveSection}
            />
          </main>
        );
      case "splitpane":
        return (
          <main className="p-8">
            <SplitPaneDashboard activeSection={activeSection} />
          </main>
        );
      default:
        return renderEnhancedSidebarDesign();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="relative">
        <EnhancedNavigation onSectionChange={setActiveSection} />
        
        
      </div>
      
      {renderDesign()}
    </div>
  );
}