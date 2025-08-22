import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { EmailCard } from "./email-card";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";
import type { Email } from "@shared/schema";

interface EmailListProps {
  emails: Email[];
  isLoading: boolean;
  selectedEmails: string[];
  onEmailSelect: (id: string, selected: boolean) => void;
  searchQuery: string;
  priorityFilter: string;
  dateFilter: string;
}

export function EmailList({
  emails,
  isLoading,
  selectedEmails,
  onEmailSelect,
  searchQuery,
  priorityFilter,
  dateFilter,
}: EmailListProps) {
  const [displayCount, setDisplayCount] = useState(10);
  const { t } = useTranslation();

  const filteredEmails = useMemo(() => {
    let filtered = [...emails];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(email =>
        email.sender.toLowerCase().includes(query) ||
        email.subject.toLowerCase().includes(query) ||
        email.preview.toLowerCase().includes(query) ||
        email.category.toLowerCase().includes(query)
      );
    }

    // Priority filter
    if (priorityFilter && priorityFilter !== "all") {
      filtered = filtered.filter(email => email.priority === priorityFilter);
    }

    // Date filter
    if (dateFilter && dateFilter !== "all") {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      switch (dateFilter) {
        case "today":
          filtered = filtered.filter(email => {
            const emailDate = new Date(email.receivedAt);
            return emailDate >= today;
          });
          break;
        case "week":
          const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
          filtered = filtered.filter(email => {
            const emailDate = new Date(email.receivedAt);
            return emailDate >= weekAgo;
          });
          break;
        case "month":
          const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
          filtered = filtered.filter(email => {
            const emailDate = new Date(email.receivedAt);
            return emailDate >= monthAgo;
          });
          break;
      }
    }

    return filtered;
  }, [emails, searchQuery, priorityFilter, dateFilter]);

  const displayedEmails = filteredEmails.slice(0, displayCount);
  const hasMore = displayCount < filteredEmails.length;

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + 10);
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex items-center space-x-2 text-slate-600">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>{t('messages.loading')}</span>
        </div>
      </div>
    );
  }

  if (filteredEmails.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-slate-600">
          <p className="text-lg font-medium mb-2">{t('messages.noEmails')}</p>
          <p className="text-sm">
            {searchQuery || priorityFilter !== "all" || dateFilter !== "all"
              ? t('messages.noEmailsDesc')
              : t('messages.emptyInbox')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-4">
      <div className="space-y-3" data-testid="email-list">
        {displayedEmails.map((email) => (
          <EmailCard
            key={email.id}
            email={email}
            isSelected={selectedEmails.includes(email.id)}
            onSelect={onEmailSelect}
          />
        ))}
      </div>

      {hasMore && (
        <div className="text-center mt-6">
          <Button
            variant="outline"
            onClick={handleLoadMore}
            className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
            data-testid="button-load-more"
          >
            {t('actions.loadMore', { count: filteredEmails.length - displayCount })}
          </Button>
        </div>
      )}
    </div>
  );
}
