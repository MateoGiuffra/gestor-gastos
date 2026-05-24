import { useTranslation } from 'react-i18next';
import { Upload as UploadIcon } from 'lucide-react';
import { SubeImportCard } from '../components/import/SubeImportCard';
import { RidesImportCard } from '../components/import/RidesImportCard';

const ImportPage = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
          <UploadIcon className="text-primary" size={20} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">{t('import.title')}</h1>
          <p className="text-sm text-gray-400">{t('import.subtitle')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SubeImportCard />
        <RidesImportCard />
      </div>
    </div>
  );
};

export default ImportPage;
