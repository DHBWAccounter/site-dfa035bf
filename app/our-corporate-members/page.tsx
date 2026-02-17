import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PreFooter } from "@/components/pre-footer";
import { FolderSidebar } from "@/components/folder-sidebar";
import { CorporateMembers } from "@/components/corporate-members";
import { PartnerOrganisations } from "@/components/partner-organisations";
import { LocationPartners } from "@/components/location-partners";
import { GenerousDonors } from "@/components/generous-donors";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Corporate Members — Bitcoin Association Switzerland",
  description: "Corporate members and partner organisations of Bitcoin Association Switzerland",
};

export default function OurCorporateMembersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-[72px] pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
            {/* Left Sidebar */}
            <aside className="lg:w-48 flex-shrink-0">
              <FolderSidebar />
            </aside>
            
            {/* Main Content */}
            <div className="flex-1">
              <CorporateMembers />
              <PartnerOrganisations />
              <LocationPartners />
              <GenerousDonors />
            </div>
          </div>
        </div>
      </main>
      
      <PreFooter />
      <Footer />
    </div>
  );
}
