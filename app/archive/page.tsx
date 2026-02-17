import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PreFooter } from "@/components/pre-footer";
import { NewsSidebar } from "@/components/news-sidebar";
import { ArchiveContent } from "@/components/archive-content";

export const metadata = {
  title: "Archive — Bitcoin Association Switzerland",
  description: "News archive for Bitcoin Association Switzerland",
};

export default function ArchivePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8 lg:gap-12">
            {/* Sidebar */}
            <aside className="lg:border-r lg:border-gray-200 lg:pr-8">
              <NewsSidebar />
            </aside>

            {/* Main Content */}
            <div>
              <ArchiveContent />
            </div>
          </div>
        </div>
      </main>

      <PreFooter />
      <Footer />
    </div>
  );
}
