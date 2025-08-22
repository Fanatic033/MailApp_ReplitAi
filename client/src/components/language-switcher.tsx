import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex items-center space-x-2">
      <Globe className="w-4 h-4 text-slate-500" />
      <Select value={i18n.language} onValueChange={changeLanguage}>
        <SelectTrigger className="w-[120px]" data-testid="select-language">
          <SelectValue placeholder={t('language.switch')} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">{t('language.english')}</SelectItem>
          <SelectItem value="ru">{t('language.russian')}</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}