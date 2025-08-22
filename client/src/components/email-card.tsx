import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CircleAlert, MinusCircle, Circle, Archive, Newspaper, TrendingUp, Palette, Briefcase, Star } from "lucide-react";
import { useDrag } from "react-dnd";
import { ItemTypes, type DragItem } from "@/types/dnd";
import { useUpdateEmailPriority } from "@/hooks/use-emails";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import type { Email } from "@shared/schema";

interface EmailCardProps {
  email: Email;
  isSelected: boolean;
  onSelect: (id: string, selected: boolean) => void;
}

const priorityConfig = {
  high: { key: "priority.high", bgClass: "bg-red-100", textClass: "text-red-700" },
  medium: { key: "priority.medium", bgClass: "bg-amber-100", textClass: "text-amber-700" },
  low: { key: "priority.low", bgClass: "bg-emerald-100", textClass: "text-emerald-700" },
  archive: { key: "priority.archive", bgClass: "bg-gray-100", textClass: "text-gray-700" },
  unassigned: { key: "priority.unassigned", bgClass: "bg-slate-100", textClass: "text-slate-600" },
};

const categoryIcons = {
  Technology: { icon: Newspaper, bgClass: "bg-blue-100", textClass: "text-blue-700" },
  Finance: { icon: TrendingUp, bgClass: "bg-green-100", textClass: "text-green-700" },
  Design: { icon: Palette, bgClass: "bg-purple-100", textClass: "text-purple-700" },
  Business: { icon: Briefcase, bgClass: "bg-indigo-100", textClass: "text-indigo-700" },
  Entertainment: { icon: Star, bgClass: "bg-pink-100", textClass: "text-pink-700" },
};

export function EmailCard({ email, isSelected, onSelect }: EmailCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const updatePriority = useUpdateEmailPriority();
  const { toast } = useToast();
  const { t } = useTranslation();

  const [{ opacity, isDrag }, drag] = useDrag(() => ({
    type: ItemTypes.EMAIL,
    item: {
      type: ItemTypes.EMAIL,
      id: email.id,
      email,
    },
    collect: (monitor: any) => ({
      opacity: monitor.isDragging() ? 0.5 : 1,
      isDrag: monitor.isDragging(),
    }),
  }), [email.id]);

  const handlePriorityChange = (priority: keyof typeof priorityConfig) => {
    updatePriority.mutate({
      id: email.id,
      priority,
    }, {
      onSuccess: () => {
        toast({
          title: t('messages.priorityUpdated'),
          description: t('messages.emailPrioritySet', { priority: t(priorityConfig[priority].key).toLowerCase() }),
        });
      },
    });
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - new Date(date).getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return t('email.timeAgo.lessThanHour');
    if (diffInHours < 24) return t('email.timeAgo.hoursAgo', { count: diffInHours });
    if (diffInHours < 48) return t('email.timeAgo.oneDayAgo');
    return t('email.timeAgo.daysAgo', { count: Math.floor(diffInHours / 24) });
  };

  const categoryConfig = categoryIcons[email.category as keyof typeof categoryIcons] || categoryIcons.Technology;
  const CategoryIcon = categoryConfig.icon;
  const priorityInfo = priorityConfig[email.priority as keyof typeof priorityConfig] || priorityConfig.unassigned;

  return (
    <div
      ref={drag}
      style={{ opacity }}
      className={cn(
        "bg-white rounded-lg border border-slate-200 p-4 cursor-move transition-all duration-200 hover:shadow-md hover:-translate-y-0.5",
        isDrag && "transform rotate-2",
        isSelected && "ring-2 ring-blue-500 ring-opacity-50"
      )}
      data-testid={`email-card-${email.id}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <Checkbox
            checked={isSelected}
            onCheckedChange={(checked) => onSelect(email.id, checked as boolean)}
            className="mt-1"
            data-testid={`checkbox-email-${email.id}`}
          />
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <h3 className="font-medium text-slate-900" data-testid={`text-sender-${email.id}`}>
                  {email.sender}
                </h3>
                <Badge className={cn("text-xs", priorityInfo.bgClass, priorityInfo.textClass)}>
                  {t(priorityInfo.key)}
                </Badge>
              </div>
              <span className="text-sm text-slate-500" data-testid={`text-date-${email.id}`}>
                {formatTimeAgo(email.receivedAt)}
              </span>
            </div>
            
            <h4 className="text-sm font-medium text-slate-800 mb-1" data-testid={`text-subject-${email.id}`}>
              {email.subject}
            </h4>
            <p className="text-sm text-slate-600 line-clamp-2 mb-3" data-testid={`text-preview-${email.id}`}>
              {email.preview}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className={cn("text-xs", categoryConfig.bgClass, categoryConfig.textClass)}>
                  <CategoryIcon className="w-3 h-3 mr-1" />
                  {email.category}
                </Badge>
                <span className="text-xs text-slate-500">{t('email.readTime', { time: email.readTime })}</span>
              </div>
              
              {/* Quick Priority Buttons */}
              <div className="flex items-center space-x-1">
                <Button
                  size="sm"
                  variant="ghost"
                  className="p-1 h-6 w-6 rounded text-red-600 hover:bg-red-50"
                  onClick={() => handlePriorityChange('high')}
                  title="High Priority"
                  data-testid={`button-priority-high-${email.id}`}
                >
                  <CircleAlert className="w-3 h-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="p-1 h-6 w-6 rounded text-amber-600 hover:bg-amber-50"
                  onClick={() => handlePriorityChange('medium')}
                  title="Medium Priority"
                  data-testid={`button-priority-medium-${email.id}`}
                >
                  <MinusCircle className="w-3 h-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="p-1 h-6 w-6 rounded text-emerald-600 hover:bg-emerald-50"
                  onClick={() => handlePriorityChange('low')}
                  title="Low Priority"
                  data-testid={`button-priority-low-${email.id}`}
                >
                  <Circle className="w-3 h-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="p-1 h-6 w-6 rounded text-gray-600 hover:bg-gray-50"
                  onClick={() => handlePriorityChange('archive')}
                  title="Archive"
                  data-testid={`button-priority-archive-${email.id}`}
                >
                  <Archive className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
