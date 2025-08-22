import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, CheckSquare, MailOpen, Archive } from "lucide-react";
import { useDrop } from "react-dnd";
import { ItemTypes, type DragItem, type Priority } from "@/types/dnd";
import { useUpdateEmailPriority } from "@/hooks/use-emails";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";

interface PriorityZoneProps {
  priority: Priority;
  title: string;
  description: string;
  count: number;
  colorClasses: string;
  countClasses: string;
}

function PriorityZone({ priority, title, description, count, colorClasses, countClasses }: PriorityZoneProps) {
  const updatePriority = useUpdateEmailPriority();
  const { toast } = useToast();
  const { t } = useTranslation();

  const [{ isOver }, drop] = useDrop({
    accept: ItemTypes.EMAIL,
    drop: (item: DragItem) => {
      updatePriority.mutate({
        id: item.id,
        priority: priority,
      }, {
        onSuccess: () => {
          toast({
            title: t('messages.priorityUpdated'),
            description: t('messages.emailMoved', { category: title }),
          });
        },
      });
      return { priority };
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop}
      className={cn(
        "p-3 rounded-lg border-2 border-dashed min-h-[60px] transition-colors",
        colorClasses,
        isOver && "border-blue-400 bg-blue-50"
      )}
      data-testid={`priority-zone-${priority}`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{title}</span>
        <Badge variant="secondary" className={countClasses}>
          {count}
        </Badge>
      </div>
      <p className="text-xs opacity-75">{description}</p>
    </div>
  );
}

interface SidebarProps {
  emails: any[];
  selectedEmails: string[];
  onSelectAll: () => void;
  onMarkAsRead: () => void;
  onBulkArchive: () => void;
}

export function Sidebar({ emails, selectedEmails, onSelectAll, onMarkAsRead, onBulkArchive }: SidebarProps) {
  const { t } = useTranslation();
  
  const priorityCounts = {
    high: emails.filter(email => email.priority === 'high').length,
    medium: emails.filter(email => email.priority === 'medium').length,
    low: emails.filter(email => email.priority === 'low').length,
    archive: emails.filter(email => email.priority === 'archive').length,
  };

  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col">
      {/* Logo and Title */}
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Mail className="text-white w-4 h-4" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-900">{t('app.title')}</h1>
            <p className="text-xs text-slate-500">{t('app.subtitle')}</p>
          </div>
        </div>
      </div>

      {/* Priority Categories */}
      <div className="flex-1 p-4">
        <h3 className="text-sm font-medium text-slate-900 mb-3">{t('priority.categories')}</h3>
        
        <div className="space-y-2">
          <PriorityZone
            priority="high"
            title={t('priority.high')}
            description={t('priority.highDesc')}
            count={priorityCounts.high}
            colorClasses="border-red-200 bg-red-50 text-red-700"
            countClasses="bg-red-100 text-red-600"
          />
          
          <PriorityZone
            priority="medium"
            title={t('priority.medium')}
            description={t('priority.mediumDesc')}
            count={priorityCounts.medium}
            colorClasses="border-amber-200 bg-amber-50 text-amber-700"
            countClasses="bg-amber-100 text-amber-600"
          />
          
          <PriorityZone
            priority="low"
            title={t('priority.low')}
            description={t('priority.lowDesc')}
            count={priorityCounts.low}
            colorClasses="border-emerald-200 bg-emerald-50 text-emerald-700"
            countClasses="bg-emerald-100 text-emerald-600"
          />
          
          <PriorityZone
            priority="archive"
            title={t('priority.archive')}
            description={t('priority.archiveDesc')}
            count={priorityCounts.archive}
            colorClasses="border-gray-200 bg-gray-50 text-gray-700"
            countClasses="bg-gray-100 text-gray-600"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-t border-slate-200">
        <h4 className="text-sm font-medium text-slate-900 mb-3">{t('actions.quickActions')}</h4>
        <div className="space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start text-sm text-slate-600 hover:bg-slate-100"
            onClick={onSelectAll}
            data-testid="button-select-all"
          >
            <CheckSquare className="w-4 h-4 mr-2" />
            {t('actions.selectAll')}
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-sm text-slate-600 hover:bg-slate-100"
            onClick={onMarkAsRead}
            disabled={selectedEmails.length === 0}
            data-testid="button-mark-read"
          >
            <MailOpen className="w-4 h-4 mr-2" />
            {t('actions.markAsRead')}
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-sm text-slate-600 hover:bg-slate-100"
            onClick={onBulkArchive}
            disabled={selectedEmails.length === 0}
            data-testid="button-bulk-archive"
          >
            <Archive className="w-4 h-4 mr-2" />
            {t('actions.bulkArchive')}
          </Button>
        </div>
        
        {/* Language Switcher */}
        <div className="mt-4 pt-4 border-t border-slate-200">
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}
