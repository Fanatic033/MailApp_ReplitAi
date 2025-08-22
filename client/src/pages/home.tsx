import { useState, useEffect } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Sidebar } from "@/components/sidebar";
import { SearchBar } from "@/components/search-bar";
import { EmailList } from "@/components/email-list";
import { useEmails, useBulkUpdateEmails } from "@/hooks/use-emails";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Lightbulb, X } from "lucide-react";

export default function Home() {
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [showOnboarding, setShowOnboarding] = useState(false);

  const { data: emails = [], isLoading, error } = useEmails();
  const bulkUpdate = useBulkUpdateEmails();
  const { toast } = useToast();

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem("newsletter-organizer-onboarding");
    if (!hasSeenOnboarding) {
      const timer = setTimeout(() => {
        setShowOnboarding(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleEmailSelect = (id: string, selected: boolean) => {
    setSelectedEmails(prev => 
      selected 
        ? [...prev, id]
        : prev.filter(emailId => emailId !== id)
    );
  };

  const handleSelectAll = () => {
    if (selectedEmails.length === emails.length) {
      setSelectedEmails([]);
    } else {
      setSelectedEmails(emails.map(email => email.id));
    }
  };

  const handleMarkAsRead = () => {
    if (selectedEmails.length === 0) return;

    bulkUpdate.mutate({
      ids: selectedEmails,
      isRead: true,
    }, {
      onSuccess: () => {
        toast({
          title: "Success",
          description: `${selectedEmails.length} emails marked as read`,
        });
        setSelectedEmails([]);
      },
    });
  };

  const handleBulkArchive = () => {
    if (selectedEmails.length === 0) return;

    bulkUpdate.mutate({
      ids: selectedEmails,
      priority: "archive",
    }, {
      onSuccess: () => {
        toast({
          title: "Success",
          description: `${selectedEmails.length} emails archived`,
        });
        setSelectedEmails([]);
      },
    });
  };

  const dismissOnboarding = () => {
    setShowOnboarding(false);
    localStorage.setItem("newsletter-organizer-onboarding", "true");
  };

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Alert className="max-w-md">
          <AlertDescription>
            Failed to load emails. Please refresh the page and try again.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-screen overflow-hidden bg-slate-50">
        <Sidebar
          emails={emails}
          selectedEmails={selectedEmails}
          onSelectAll={handleSelectAll}
          onMarkAsRead={handleMarkAsRead}
          onBulkArchive={handleBulkArchive}
        />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            dateFilter={dateFilter}
            onDateFilterChange={setDateFilter}
            totalEmails={emails.length}
          />
          
          <EmailList
            emails={emails}
            isLoading={isLoading}
            selectedEmails={selectedEmails}
            onEmailSelect={handleEmailSelect}
            searchQuery={searchQuery}
            priorityFilter={priorityFilter}
            dateFilter={dateFilter}
          />
        </div>

        {/* Onboarding Tooltip */}
        {showOnboarding && (
          <div className="fixed top-4 right-4 bg-blue-600 text-white p-4 rounded-lg shadow-lg max-w-sm z-50">
            <div className="flex items-start space-x-2">
              <Lightbulb className="text-blue-200 mt-0.5 w-4 h-4 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="font-medium mb-1">Welcome to Newsletter Organizer!</h4>
                <p className="text-sm text-blue-100 mb-2">
                  Drag emails to priority categories on the left, or use the quick action buttons. 
                  Your changes are automatically saved.
                </p>
                <button
                  onClick={dismissOnboarding}
                  className="text-xs text-blue-200 hover:text-white flex items-center"
                  data-testid="button-dismiss-onboarding"
                >
                  Got it <X className="w-3 h-3 ml-1" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DndProvider>
  );
}
