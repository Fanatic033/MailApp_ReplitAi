import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  priorityFilter: string;
  onPriorityFilterChange: (priority: string) => void;
  dateFilter: string;
  onDateFilterChange: (date: string) => void;
  totalEmails: number;
}

export function SearchBar({
  searchQuery,
  onSearchChange,
  priorityFilter,
  onPriorityFilterChange,
  dateFilter,
  onDateFilterChange,
  totalEmails,
}: SearchBarProps) {
  const { t } = useTranslation();
  
  return (
    <div className="bg-white border-b border-slate-200 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold text-slate-900">{t('navigation.inbox')}</h2>
          <span className="text-sm text-slate-500" data-testid="text-total-emails">
            {t('navigation.totalEmails', { count: totalEmails })}
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Input
              type="text"
              placeholder={t('search.placeholder')}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-64 pl-10 pr-4"
              data-testid="input-search"
            />
            <Search className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
          </div>
          
          <Select value={priorityFilter} onValueChange={onPriorityFilterChange}>
            <SelectTrigger className="w-[180px]" data-testid="select-priority-filter">
              <SelectValue placeholder={t('search.allPriorities')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('search.allPriorities')}</SelectItem>
              <SelectItem value="high">{t('priority.high')}</SelectItem>
              <SelectItem value="medium">{t('priority.medium')}</SelectItem>
              <SelectItem value="low">{t('priority.low')}</SelectItem>
              <SelectItem value="unassigned">{t('priority.unassigned')}</SelectItem>
            </SelectContent>
          </Select>

          <Select value={dateFilter} onValueChange={onDateFilterChange}>
            <SelectTrigger className="w-[150px]" data-testid="select-date-filter">
              <SelectValue placeholder={t('search.allDates')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('search.allDates')}</SelectItem>
              <SelectItem value="today">{t('search.today')}</SelectItem>
              <SelectItem value="week">{t('search.thisWeek')}</SelectItem>
              <SelectItem value="month">{t('search.thisMonth')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
