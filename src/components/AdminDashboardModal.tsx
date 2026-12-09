import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Plus, 
  Edit3, 
  Trash2, 
  Download, 
  Upload, 
  Image as ImageIcon, 
  FileText, 
  Smartphone, 
  Gamepad2, 
  ShieldCheck, 
  Settings, 
  Inbox, 
  Database, 
  Save, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Filter, 
  Sparkles, 
  Layers, 
  Eye, 
  LogOut, 
  Phone, 
  MessageSquare,
  KeyRound,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
  Move,
  Palette,
  Archive,
  ArchiveRestore,
  Copy,
  ArrowUpToLine,
  ArrowDownToLine,
  Sliders,
  Type,
  Megaphone
} from 'lucide-react';
import { 
  ArticleItem, 
  ServiceItem, 
  ApkItem, 
  CustomerOrder, 
  AdminSettings, 
  Language, 
  ServiceCategory,
  ApkCategory,
  ThemeSettings
} from '../types';
import { 
  getStoredArticles, 
  addArticle, 
  updateArticle, 
  deleteArticle, 
  moveArticleUp,
  moveArticleDown,
  setArticleRank,
  moveArticleToTop,
  moveArticleToBottom,
  toggleArchiveArticle,
  archiveAllArticles,
  unarchiveAllArticles,
  duplicateArticle,
  getStoredApks, 
  addApk, 
  updateApk, 
  deleteApk, 
  moveApkUp,
  moveApkDown,
  setApkRank,
  getStoredServices, 
  addService, 
  updateService, 
  deleteService, 
  moveServiceUp,
  moveServiceDown,
  setServiceRank,
  getStoredCategories,
  moveCategoryUp,
  moveCategoryDown,
  setCategoryRank,
  resetCategoriesOrder,
  CategoryOrderItem,
  getStoredOrders, 
  updateOrderStatus, 
  deleteOrder, 
  getStoredSettings, 
  saveSettings, 
  getStoredTheme,
  saveTheme,
  resetThemeToDefault,
  THEME_PRESETS,
  DEFAULT_THEME,
  exportAllDatabaseJSON, 
  importDatabaseJSON, 
  resetToDefaults,
  setAdminSession
} from '../utils/adminStorage';
import { ApkIconRenderer } from './ProductCustomArtwork';
import { MarketingPromoStudio } from './MarketingPromoStudio';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: Language;
  onDataChanged?: () => void;
  standalone?: boolean;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  lang = 'ar',
  onDataChanged,
  standalone = false
}) => {
  const isAr = lang === 'ar';

  // Active top navigation tab
  const [activeTab, setActiveTab] = useState<'apks' | 'categories' | 'services' | 'articles' | 'promo' | 'theme' | 'orders' | 'settings' | 'backup'>('apks');

  // Loaded data lists
  const [apksList, setApksList] = useState<ApkItem[]>([]);
  const [categoriesList, setCategoriesList] = useState<CategoryOrderItem[]>([]);
  const [articlesList, setArticlesList] = useState<ArticleItem[]>([]);
  const [servicesList, setServicesList] = useState<ServiceItem[]>([]);
  const [ordersList, setOrdersList] = useState<CustomerOrder[]>([]);
  const [settings, setSettings] = useState<AdminSettings>(getStoredSettings());
  const [themeSettings, setThemeSettings] = useState<ThemeSettings>(getStoredTheme());

  // Search & Filter queries within tabs
  const [searchQuery, setSearchQuery] = useState('');
  const [articleArchiveFilter, setArticleArchiveFilter] = useState<'all' | 'active' | 'archived'>('all');

  // Notifications / Feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals for editing / adding
  const [editingApk, setEditingApk] = useState<Partial<ApkItem> | null>(null);
  const [isApkFormOpen, setIsApkFormOpen] = useState(false);

  const [editingArticle, setEditingArticle] = useState<Partial<ArticleItem> | null>(null);
  const [isArticleFormOpen, setIsArticleFormOpen] = useState(false);

  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [isServiceFormOpen, setIsServiceFormOpen] = useState(false);

  // Image upload preview helpers
  const fileInputRef = useRef<HTMLInputElement>(null);
  const apkIconInputRef = useRef<HTMLInputElement>(null);

  // Load all data on open
  const refreshData = () => {
    setApksList(getStoredApks());
    setCategoriesList(getStoredCategories('ar'));
    setArticlesList(getStoredArticles());
    setServicesList(getStoredServices('ar'));
    setOrdersList(getStoredOrders());
    setSettings(getStoredSettings());
    setThemeSettings(getStoredTheme());
    if (onDataChanged) onDataChanged();
  };

  useEffect(() => {
    if (isOpen) {
      refreshData();
    }
  }, [isOpen]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Reorder APKs
  const handleMoveApkUp = (id: string) => {
    const updated = moveApkUp(id);
    setApksList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم تقديم التطبيق للأعلى ⬆️' : 'Moved APK up');
  };

  const handleMoveApkDown = (id: string) => {
    const updated = moveApkDown(id);
    setApksList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم تأخير التطبيق للأسفل ⬇️' : 'Moved APK down');
  };

  const handleSetApkRank = (id: string, rank: number) => {
    const updated = setApkRank(id, rank);
    setApksList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? `تم تعيين الترتيب إلى #${rank} 🎯` : `Set rank to #${rank}`);
  };

  // Reorder Services
  const handleMoveServiceUp = (id: string) => {
    const updated = moveServiceUp(id, 'ar');
    setServicesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم تقديم الخدمة للأعلى ⬆️' : 'Moved service up');
  };

  const handleMoveServiceDown = (id: string) => {
    const updated = moveServiceDown(id, 'ar');
    setServicesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم تأخير الخدمة للأسفل ⬇️' : 'Moved service down');
  };

  const handleSetServiceRank = (id: string, rank: number) => {
    const updated = setServiceRank(id, rank, 'ar');
    setServicesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? `تم تعيين ترتيب الخدمة إلى #${rank} 🎯` : `Set service rank to #${rank}`);
  };

  // Reorder Categories
  const handleMoveCategoryUp = (id: ServiceCategory) => {
    const updated = moveCategoryUp(id, 'ar');
    setCategoriesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم تقديم التصنيف للأعلى ⬆️' : 'Moved category up');
  };

  const handleMoveCategoryDown = (id: ServiceCategory) => {
    const updated = moveCategoryDown(id, 'ar');
    setCategoriesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم تأخير التصنيف للأسفل ⬇️' : 'Moved category down');
  };

  const handleSetCategoryRank = (id: ServiceCategory, rank: number) => {
    const updated = setCategoryRank(id, rank, 'ar');
    setCategoriesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? `تم تعيين ترتيب التصنيف إلى #${rank} 🎯` : `Set category rank to #${rank}`);
  };

  const handleResetCategories = () => {
    if (confirm(isAr ? 'هل أنت متأكد من استعادة الترتيب الافتراضي للتصنيفات؟' : 'Reset categories order?')) {
      const updated = resetCategoriesOrder('ar');
      setCategoriesList(updated);
      if (onDataChanged) onDataChanged();
      showToast(isAr ? 'تمت استعادة الترتيب الأصلي للتصنيفات' : 'Categories reset');
    }
  };

  // Reorder Articles Handlers
  const handleMoveArticleUp = (id: string) => {
    const updated = moveArticleUp(id);
    setArticlesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم تقديم المنشور للأعلى ⬆️' : 'Moved article up');
  };

  const handleMoveArticleDown = (id: string) => {
    const updated = moveArticleDown(id);
    setArticlesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم تأخير المنشور للأسفل ⬇️' : 'Moved article down');
  };

  const handleSetArticleRank = (id: string, rank: number) => {
    const updated = setArticleRank(id, rank);
    setArticlesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? `تم تعيين ترتيب المنشور إلى #${rank} 🎯` : `Set article rank to #${rank}`);
  };

  const handleMoveArticleToTop = (id: string) => {
    const updated = moveArticleToTop(id);
    setArticlesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم نقل المنشور لأول القائمة 🔝' : 'Moved article to top');
  };

  const handleMoveArticleToBottom = (id: string) => {
    const updated = moveArticleToBottom(id);
    setArticlesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم نقل المنشور لآخر القائمة 🔻' : 'Moved article to bottom');
  };

  // Article Archiving Handlers
  const handleToggleArchiveArticle = (id: string, title: string) => {
    const updated = toggleArchiveArticle(id);
    setArticlesList(updated);
    if (onDataChanged) onDataChanged();
    const item = updated.find(a => a.id === id);
    if (item?.isArchived) {
      showToast(isAr ? `تمت أرشفة "${title}" بنجاح 📦` : `Archived "${title}"`);
    } else {
      showToast(isAr ? `تمت استعادة "${title}" من الأرشيف ونشره 🟢` : `Restored "${title}" from archive`);
    }
  };

  const handleArchiveAllArticles = () => {
    if (confirm(isAr ? 'هل أنت متأكد من رغبتك في أرشفة جميع المنشورات والمقالات دفعة واحدة؟' : 'Archive all articles?')) {
      const updated = archiveAllArticles();
      setArticlesList(updated);
      if (onDataChanged) onDataChanged();
      showToast(isAr ? 'تمت أرشفة جميع المنشورات بنجاح 📦' : 'All articles archived');
    }
  };

  const handleUnarchiveAllArticles = () => {
    if (confirm(isAr ? 'هل أنت متأكد من رغبتك في إلغاء أرشفة واستعادة جميع المنشورات؟' : 'Restore all articles?')) {
      const updated = unarchiveAllArticles();
      setArticlesList(updated);
      if (onDataChanged) onDataChanged();
      showToast(isAr ? 'تمت استعادة ونشر جميع المنشورات 🟢' : 'All articles restored');
    }
  };

  const handleDuplicateArticle = (id: string) => {
    const updated = duplicateArticle(id);
    setArticlesList(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم استنساخ المنشور بنجاح 📄' : 'Article duplicated');
  };

  // Theme Customization Handlers
  const handleApplyPresetTheme = (presetKey: string) => {
    const preset = THEME_PRESETS[presetKey];
    if (!preset) return;
    const updated = { ...preset.theme };
    setThemeSettings(updated);
    saveTheme(updated);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? `تم تطبيق ثيم: ${preset.name} بنجاح ✨` : `Theme "${preset.nameEn}" applied`);
  };

  const handleSaveCustomTheme = () => {
    saveTheme(themeSettings);
    if (onDataChanged) onDataChanged();
    showToast(isAr ? 'تم حفظ ألوان وتصميم الموقع بنجاح 🎨' : 'Theme saved successfully');
  };

  const handleResetTheme = () => {
    if (confirm(isAr ? 'هل أنت متأكد من استعادة ألوان وتصميم الموقع الافتراضي؟' : 'Reset theme to default?')) {
      const def = resetThemeToDefault();
      setThemeSettings(def);
      if (onDataChanged) onDataChanged();
      showToast(isAr ? 'تمت استعادة التصميم الافتراضي' : 'Theme reset to default');
    }
  };

  if (!isOpen) return null;

  /* =========================================================================
     IMAGE FILE CONVERTER (File -> Base64)
     ========================================================================= */
  const handleImageFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onComplete: (base64Url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert(isAr ? 'حجم الصورة كبير جداً! يرجى اختيار صورة أقل من 5 ميجابايت' : 'Image too large! Please choose an image under 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onComplete(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  /* =========================================================================
     APK HANDLERS (Add, Edit, Delete, Save)
     ========================================================================= */
  const handleOpenAddApk = () => {
    setEditingApk({
      id: `apk-${Date.now()}`,
      title: '',
      category: 'apps',
      categoryName: 'تطبيقات الأندرويد',
      version: 'v1.0',
      size: '15 MB',
      downloadUrl: settings.apkDownloadUrl,
      icon: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?w=300&q=80',
      screenshots: [],
      description: '',
      features: ['تحميل سريع ومباشر', 'متوافق مع جميع أجهزة أندرويد', 'فحص أمني معتمد وخالٍ من الفيروسات'],
      downloadsCount: 1,
      rating: 5.0,
      isFeatured: true,
      dateAdded: new Date().toISOString().split('T')[0],
      packageType: 'apk'
    });
    setIsApkFormOpen(true);
  };

  const handleSaveApk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingApk || !editingApk.title || !editingApk.downloadUrl) {
      alert(isAr ? 'يرجى كتابة اسم التطبيق ورابط التحميل' : 'Please provide app title and download link');
      return;
    }

    const fullApk: ApkItem = {
      id: editingApk.id || `apk-${Date.now()}`,
      title: editingApk.title,
      category: editingApk.category || 'apps',
      categoryName: editingApk.categoryName || (editingApk.category === 'games' ? 'ألعاب الأندرويد' : 'تطبيقات وأدوات'),
      version: editingApk.version || 'v1.0',
      size: editingApk.size || '20 MB',
      downloadUrl: editingApk.downloadUrl,
      icon: editingApk.icon || 'svg:gamepad',
      screenshots: editingApk.screenshots || [],
      description: editingApk.description || '',
      features: editingApk.features || ['متوافق مع أندرويد', 'تحميل سريع ومباشر'],
      downloadsCount: editingApk.downloadsCount || 100,
      rating: editingApk.rating || 4.9,
      isFeatured: editingApk.isFeatured ?? true,
      dateAdded: editingApk.dateAdded || new Date().toISOString().split('T')[0],
      packageType: editingApk.packageType || 'apk'
    };

    updateApk(fullApk);
    setIsApkFormOpen(false);
    setEditingApk(null);
    refreshData();
    showToast(isAr ? 'تم حفظ التطبيق/اللعبة بنجاح ونشرها في المتجر!' : 'APK saved and published successfully!');
  };

  const handleDeleteApk = (id: string, title: string) => {
    if (confirm(isAr ? `هل أنت متأكد من حذف (${title})؟` : `Delete APK (${title})?`)) {
      deleteApk(id);
      refreshData();
      showToast(isAr ? 'تم حذف التطبيق بنجاح' : 'APK deleted successfully');
    }
  };

  /* =========================================================================
     ARTICLE HANDLERS (Add, Edit, Delete, Save)
     ========================================================================= */
  const handleOpenAddArticle = () => {
    setEditingArticle({
      id: `art-${Date.now()}`,
      title: '',
      category: 'programming',
      categoryName: 'برمجة وتطوير الأنظمة',
      readTime: '4 دقائق',
      date: new Date().getFullYear().toString(),
      author: 'مشرف رقيب',
      summary: '',
      image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=800&q=80',
      warningNote: '',
      stepsGuide: [
        {
          stepNumber: 1,
          stepTitle: 'الخطوة الأولى',
          stepDetail: 'شرح الخطوة الأولى بالتفصيل...',
          proTip: 'نصيحة تقنية مهمة'
        }
      ],
      contentSections: [
        {
          heading: 'مقدمة المقال',
          body: 'اكتب محتوى الفقرة هنا...'
        }
      ]
    });
    setIsArticleFormOpen(true);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle || !editingArticle.title || !editingArticle.summary) {
      alert(isAr ? 'يرجى كتابة عنوان المقال والملخص' : 'Please provide title and summary');
      return;
    }

    const fullArticle: ArticleItem = {
      id: editingArticle.id || `art-${Date.now()}`,
      title: editingArticle.title,
      category: editingArticle.category || 'programming',
      categoryName: editingArticle.categoryName || 'خدمات وحلول رقمية',
      readTime: editingArticle.readTime || '5 دقائق قراءة',
      date: editingArticle.date || `محدث لعام ${new Date().getFullYear()}`,
      author: editingArticle.author || 'فريق رقيب الهندسي',
      summary: editingArticle.summary,
      image: editingArticle.image || 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=800&q=80',
      warningNote: editingArticle.warningNote || '',
      stepsGuide: editingArticle.stepsGuide || [],
      contentSections: editingArticle.contentSections || []
    };

    updateArticle(fullArticle);
    setIsArticleFormOpen(false);
    setEditingArticle(null);
    refreshData();
    showToast(isAr ? 'تم نشر وتحديث المقال بنجاح في الموقع!' : 'Article published successfully!');
  };

  const handleDeleteArticle = (id: string, title: string) => {
    if (confirm(isAr ? `هل أنت متأكد من حذف المقال (${title})؟` : `Delete article (${title})?`)) {
      deleteArticle(id);
      refreshData();
      showToast(isAr ? 'تم حذف المقال بنجاح' : 'Article deleted successfully');
    }
  };

  /* =========================================================================
     SERVICE HANDLERS
     ========================================================================= */
  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !editingService.title) return;

    const fullService: ServiceItem = {
      id: editingService.id || `serv-${Date.now()}`,
      title: editingService.title,
      category: editingService.category || 'programming',
      categoryName: editingService.categoryName || 'خدمات تقنية',
      shortDesc: editingService.shortDesc || '',
      fullDesc: editingService.fullDesc || '',
      icon: editingService.icon || 'Code',
      badge: editingService.badge || '',
      popular: editingService.popular ?? false,
      estimatedTime: editingService.estimatedTime || 'فوري',
      successRate: editingService.successRate || '99%',
      guarantee: editingService.guarantee || 'ضمان شامل 100%',
      steps: editingService.steps || [],
      requirements: editingService.requirements || [],
      features: editingService.features || []
    };

    updateService(fullService, 'ar');
    setIsServiceFormOpen(false);
    setEditingService(null);
    refreshData();
    showToast(isAr ? 'تم حفظ وتحديث الخدمة بنجاح' : 'Service updated successfully');
  };

  const handleDeleteService = (id: string, title: string) => {
    if (confirm(isAr ? `حذف الخدمة (${title})؟` : `Delete service (${title})?`)) {
      deleteService(id, 'ar');
      refreshData();
      showToast(isAr ? 'تم حذف الخدمة' : 'Service deleted');
    }
  };

  /* =========================================================================
     SETTINGS HANDLERS
     ========================================================================= */
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveSettings(settings);
    refreshData();
    showToast(isAr ? 'تم حفظ وتطبيق الإعدادات بنجاح!' : 'Settings saved successfully!');
  };

  /* =========================================================================
     BACKUP & RESTORE HANDLERS
     ========================================================================= */
  const handleExportJSON = () => {
    const jsonStr = exportAllDatabaseJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `raqeeb-database-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(isAr ? 'تم تحميل ملف النسخة الاحتياطية بنجاح!' : 'Backup exported successfully!');
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content && importDatabaseJSON(content)) {
        refreshData();
        showToast(isAr ? 'تم استيراد واستعادة البيانات بنجاح!' : 'Data restored successfully!');
      } else {
        alert(isAr ? 'فشل استيراد الملف! تأكد من صحة تنسيق JSON.' : 'Failed to import JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDefaults = () => {
    if (confirm(isAr ? 'تحذير: هل أنت متأكد من استعادة بيانات الموقع الأصلية؟ سيتم مسح أي تعديلات غير محفوظة خارجياً.' : 'Reset all data to defaults?')) {
      resetToDefaults();
      refreshData();
      showToast(isAr ? 'تمت استعادة البيانات الافتراضية بنجاح' : 'Reset to defaults');
    }
  };

  const handleLogout = () => {
    setAdminSession(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-xl overflow-hidden animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-7xl h-[94vh] bg-slate-950 rounded-3xl border border-cyan-500/40 shadow-2xl shadow-cyan-950/70 flex flex-col overflow-hidden text-right"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        {/* Top Gradient Header Ribbon */}
        <div className="h-2 w-full bg-gradient-to-r from-cyan-500 via-blue-600 via-indigo-600 to-emerald-400 shrink-0" />

        {/* Dashboard Header Bar */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
          
          {/* Brand & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 shadow-lg shadow-amber-500/20 shrink-0">
              <img 
                src="/assets/aistudio/1796761209584_4d954da4.jpg" 
                alt="لوجو متجر رقيب برو" 
                className="w-full h-full object-cover rounded-full bg-white"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black text-white">
                  {isAr ? 'لوحة تحكم النظام الشاملة - متجر رقيب برو' : 'Rqeeb Pro Store Admin Panel'}
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-600/50 text-emerald-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {isAr ? 'متصل (المالك)' : 'Owner Active'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                {isAr ? 'إدارة ونشر التطبيقات والألعاب APK، رفع الصور والمنشورات، تعديل الخدمات، وسجل الطلبات' : 'Manage APK apps & games, articles, images, services & orders'}
              </p>
            </div>
          </div>

          {/* Quick Actions & Close */}
          <div className="flex items-center gap-2">
            {standalone && (
              <a
                href="https://rqeebpro.store"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-950/70 hover:bg-blue-900 border border-blue-700/50 text-blue-300 text-xs font-bold transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isAr ? 'فتح المتجر' : 'View Store'}</span>
              </a>
            )}
            <button
              onClick={refreshData}
              title={isAr ? 'تحديث البيانات' : 'Refresh'}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-950/70 hover:bg-rose-900 border border-rose-700/50 text-rose-300 text-xs font-bold transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isAr ? 'تسجيل خروج' : 'Logout'}</span>
            </button>
            {!standalone && (
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div className="absolute top-16 right-6 z-50 p-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xl flex items-center gap-2 text-xs font-bold animate-in slide-in-from-top-4 duration-200">
            <CheckCircle2 className="w-4 h-4" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Main Dashboard Navigation Tabs */}
        <div className="px-4 sm:px-6 py-2 bg-slate-950 border-b border-slate-800/80 flex items-center gap-1.5 sm:gap-2 overflow-x-auto shrink-0 no-scrollbar">
          
          <button
            onClick={() => { setActiveTab('apks'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
              activeTab === 'apks'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>{isAr ? 'متجر تطبيقات وألعاب APK' : 'APK Apps & Games'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-900/80 border border-slate-700">
              {apksList.length}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab('articles'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
              activeTab === 'articles'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{isAr ? 'المنشورات والمقالات والصور' : 'Articles & Images'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-900/80 border border-slate-700">
              {articlesList.length}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab('categories'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
              activeTab === 'categories'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <ArrowUpDown className="w-4 h-4" />
            <span>{isAr ? 'ترتيب التصنيفات' : 'Categories Order'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-900/80 border border-slate-700">
              {categoriesList.length}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab('services'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
              activeTab === 'services'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{isAr ? 'الخدمات وترتيبها' : 'Services & Order'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-900/80 border border-slate-700">
              {servicesList.length}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab('promo'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
              activeTab === 'promo'
                ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white shadow-md shadow-amber-900/40'
                : 'text-amber-300/90 hover:text-white hover:bg-slate-900 border border-amber-500/20'
            }`}
          >
            <Megaphone className="w-4 h-4" />
            <span>{isAr ? 'الترويج والإعلانات الممولة' : 'Promo & Ad Studio'}</span>
          </button>

          <button
            onClick={() => { setActiveTab('theme'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
              activeTab === 'theme'
                ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white shadow-md shadow-purple-900/40 ring-1 ring-purple-400/50'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Palette className="w-4 h-4 text-purple-400" />
            <span>{isAr ? 'ألوان وتصميم الموقع' : 'Theme & Colors'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-purple-950/80 border border-purple-600/60 text-purple-300 font-mono">
              VIP
            </span>
          </button>

          <button
            onClick={() => { setActiveTab('orders'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Inbox className="w-4 h-4" />
            <span>{isAr ? 'سجل الطلبات والاستفسارات' : 'Orders'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-950 border border-amber-600/50 text-amber-300">
              {ordersList.length}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab('settings'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>{isAr ? 'إعدادات النظام والـ PIN' : 'Settings & PIN'}</span>
          </button>

          <button
            onClick={() => { setActiveTab('backup'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
              activeTab === 'backup'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>{isAr ? 'النسخ الاحتياطي JSON' : 'Backup & Restore'}</span>
          </button>

        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-950/70">
          
          {/* =================================================================
              TAB 1: APK APPS & GAMES STORE MANAGEMENT
              ================================================================= */}
          {activeTab === 'apks' && (
            <div className="space-y-6">
              
              {/* Actions Header Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                <div className="relative flex-1 max-w-md">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isAr ? 'بحث في التطبيقات والألعاب...' : 'Search APKs and games...'}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400"
                  />
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleOpenAddApk}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/20 transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? 'إضافة / رفع تطبيق أو لعبة APK جديدة' : 'Add / Upload New APK'}</span>
                  </button>
                </div>
              </div>

              {/* APKs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {apksList
                  .filter(apk => !searchQuery || apk.title.toLowerCase().includes(searchQuery.toLowerCase()) || apk.description.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map(apk => (
                    <div 
                      key={apk.id}
                      className="bg-slate-900/90 rounded-2xl border border-slate-800 hover:border-cyan-500/50 p-4 space-y-3 transition flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <ApkIconRenderer
                            iconValue={apk.icon}
                            alt={apk.title}
                            className="w-14 h-14 shadow-md"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1 mb-1">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-800/60 text-cyan-300">
                                {apk.category === 'games' ? '🎮 لعبة أندرويد' : '📱 تطبيق أندرويد'}
                              </span>
                              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-800/50">
                                {apk.version}
                              </span>
                            </div>
                            <h3 className="text-sm font-bold text-white line-clamp-1">{apk.title}</h3>
                            <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-1">
                              <span>📦 {apk.size}</span>
                              <span>•</span>
                              <span>⭐ {apk.rating}</span>
                              <span>•</span>
                              <span>⬇️ {apk.downloadsCount.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                          {apk.description}
                        </p>

                        <div className="p-2 rounded-xl bg-slate-950 border border-slate-800/80 text-[11px] text-slate-300 space-y-1">
                          <div className="font-mono truncate text-[10px] text-cyan-400">
                            🔗 {apk.downloadUrl}
                          </div>
                        </div>

                        {/* Interactive Reordering Controls */}
                        <div className="p-2.5 rounded-xl bg-slate-950 border border-cyan-800/40 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded-md bg-cyan-950 border border-cyan-700/60 text-cyan-300">
                              #{apksList.findIndex(a => a.id === apk.id) + 1}
                            </span>
                            <span className="text-[11px] text-slate-300 font-bold">{isAr ? 'الترتيب بالموقع' : 'Order'}</span>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleMoveApkUp(apk.id)}
                              title={isAr ? 'تقديم لأعلى' : 'Move Up'}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 hover:text-white transition cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveApkDown(apk.id)}
                              title={isAr ? 'تأخير لأسفل' : 'Move Down'}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 hover:text-white transition cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            
                            {/* Rank selector dropdown */}
                            <select
                              value={apksList.findIndex(a => a.id === apk.id) + 1}
                              onChange={(e) => handleSetApkRank(apk.id, Number(e.target.value))}
                              className="bg-slate-900 border border-cyan-700/50 text-cyan-200 rounded-lg px-2 py-1 text-xs cursor-pointer font-bold focus:outline-none"
                              title={isAr ? 'تحديد الترتيب بدقة' : 'Set rank'}
                            >
                              {apksList.map((_, rIdx) => (
                                <option key={rIdx + 1} value={rIdx + 1}>
                                  {isAr ? `ترتيب #${rIdx + 1}` : `Rank #${rIdx + 1}`}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                        <a
                          href={apk.downloadUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-700/50 text-cyan-300 text-[11px] font-bold transition"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{isAr ? 'تجربة التحميل' : 'Download'}</span>
                        </a>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setEditingApk({ ...apk });
                              setIsApkFormOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
                            title={isAr ? 'تعديل' : 'Edit'}
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteApk(apk.id, apk.title)}
                            className="p-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 transition cursor-pointer"
                            title={isAr ? 'حذف' : 'Delete'}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
              </div>

            </div>
          )}

          {/* =================================================================
          {/* =================================================================
              TAB 2: ARTICLES, POSTS & IMAGE UPLOADS (FULL MASTER CONTROLS)
              ================================================================= */}
          {activeTab === 'articles' && (
            <div className="space-y-6">
              
              {/* Header Banner & Master Control Bar */}
              <div className="bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={isAr ? 'بحث في المنشورات والمقالات...' : 'Search articles...'}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400"
                    />
                    <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* Add new article button */}
                    <button
                      onClick={handleOpenAddArticle}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/20 transition cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{isAr ? 'إضافة منشور جديد (مع رفع الصور)' : 'Add New Article'}</span>
                    </button>

                    {/* Bulk Archive All Button */}
                    <button
                      type="button"
                      onClick={handleArchiveAllArticles}
                      title={isAr ? 'أرشفة جميع المنشورات دفعة واحدة' : 'Archive all'}
                      className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-amber-950/80 hover:bg-amber-900 border border-amber-700/60 text-amber-300 text-xs font-bold transition cursor-pointer"
                    >
                      <Archive className="w-3.5 h-3.5" />
                      <span>{isAr ? 'أرشفة الجميع' : 'Archive All'}</span>
                    </button>

                    {/* Bulk Restore All Button */}
                    <button
                      type="button"
                      onClick={handleUnarchiveAllArticles}
                      title={isAr ? 'استعادة وإلغاء أرشفة جميع المنشورات' : 'Restore all'}
                      className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/60 text-emerald-300 text-xs font-bold transition cursor-pointer"
                    >
                      <ArchiveRestore className="w-3.5 h-3.5" />
                      <span>{isAr ? 'استعادة الجميع' : 'Restore All'}</span>
                    </button>
                  </div>
                </div>

                {/* Filter Pills for Status */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setArticleArchiveFilter('all')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                        articleArchiveFilter === 'all'
                          ? 'bg-cyan-600 text-white shadow-md'
                          : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {isAr ? 'جميع المنشورات' : 'All'} ({articlesList.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setArticleArchiveFilter('active')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                        articleArchiveFilter === 'active'
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-slate-950 text-slate-400 hover:text-emerald-400 border border-slate-800'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>{isAr ? 'النشطة المنشورة' : 'Active'}</span> ({articlesList.filter(a => !a.isArchived).length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setArticleArchiveFilter('archived')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                        articleArchiveFilter === 'archived'
                          ? 'bg-amber-600 text-white shadow-md'
                          : 'bg-slate-950 text-slate-400 hover:text-amber-400 border border-slate-800'
                      }`}
                    >
                      <span>📦</span>
                      <span>{isAr ? 'المؤرشفة' : 'Archived'}</span> ({articlesList.filter(a => a.isArchived).length})
                    </button>
                  </div>

                  <span className="text-[11px] text-slate-400">
                    {isAr ? '💡 يمكنك تحريك أي منشور لأي ترتيب، أو أرشفته أو استنساخه' : '💡 Reorder, archive, or duplicate any post'}
                  </span>
                </div>
              </div>

              {/* Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {articlesList
                  .filter(art => {
                    const matchesSearch = !searchQuery || art.title.toLowerCase().includes(searchQuery.toLowerCase()) || art.summary.toLowerCase().includes(searchQuery.toLowerCase());
                    const matchesFilter = articleArchiveFilter === 'all' 
                      ? true 
                      : articleArchiveFilter === 'active' 
                        ? !art.isArchived 
                        : !!art.isArchived;
                    return matchesSearch && matchesFilter;
                  })
                  .map((art) => {
                    const rankIndex = articlesList.findIndex(a => a.id === art.id) + 1;
                    return (
                      <div 
                        key={art.id}
                        className={`bg-slate-900/90 rounded-2xl border ${
                          art.isArchived ? 'border-amber-700/60' : 'border-slate-800 hover:border-cyan-500/50'
                        } overflow-hidden flex flex-col justify-between transition shadow-md`}
                      >
                        <div>
                          {/* Image & Header Badges */}
                          <div className="relative h-44 bg-slate-950 overflow-hidden">
                            <img 
                              src={art.image} 
                              alt={art.title} 
                              className="w-full h-full object-cover transition duration-300 hover:scale-105"
                            />
                            <div className="absolute top-2 right-2 flex items-center gap-1.5">
                              <span className="bg-slate-950/85 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-cyan-300 border border-cyan-800/50">
                                {art.categoryName}
                              </span>
                              {art.isArchived ? (
                                <span className="bg-amber-950/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-amber-300 border border-amber-600/70">
                                  📦 {isAr ? 'مؤرشف' : 'Archived'}
                                </span>
                              ) : (
                                <span className="bg-emerald-950/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-emerald-300 border border-emerald-600/70">
                                  🟢 {isAr ? 'نشط' : 'Active'}
                                </span>
                              )}
                            </div>

                            <div className="absolute bottom-2 left-2 bg-slate-950/80 px-2 py-0.5 rounded-md text-[10px] font-mono text-slate-300">
                              #{rankIndex}
                            </div>
                          </div>

                          <div className="p-4 space-y-2">
                            <div className="flex items-center gap-2 text-[10px] text-slate-400">
                              <span>✍️ {art.author}</span>
                              <span>•</span>
                              <span>⏱️ {art.readTime}</span>
                              <span>•</span>
                              <span>📅 {art.date}</span>
                            </div>
                            <h3 className="text-sm font-bold text-white line-clamp-2 leading-snug">
                              {art.title}
                            </h3>
                            <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                              {art.summary}
                            </p>
                          </div>
                        </div>

                        {/* Interactive Reordering Controls */}
                        <div className="p-3 bg-slate-950/80 border-t border-slate-800 space-y-2.5">
                          
                          <div className="flex items-center justify-between gap-1">
                            <div className="flex items-center gap-1">
                              <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded-md bg-cyan-950 border border-cyan-700/60 text-cyan-300">
                                #{rankIndex}
                              </span>
                              <span className="text-[11px] text-slate-300 font-bold">{isAr ? 'ترتيب المنشور' : 'Rank'}</span>
                            </div>

                            {/* Arrow Buttons & To Top / To Bottom */}
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleMoveArticleToTop(art.id)}
                                title={isAr ? 'نقل لأول القائمة' : 'Move to top'}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 hover:text-white transition cursor-pointer"
                              >
                                <ArrowUpToLine className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveArticleUp(art.id)}
                                title={isAr ? 'تقديم لأعلى' : 'Move Up'}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 hover:text-white transition cursor-pointer"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveArticleDown(art.id)}
                                title={isAr ? 'تأخير لأسفل' : 'Move Down'}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 hover:text-white transition cursor-pointer"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveArticleToBottom(art.id)}
                                title={isAr ? 'نقل لآخر القائمة' : 'Move to bottom'}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 hover:text-white transition cursor-pointer"
                              >
                                <ArrowDownToLine className="w-3.5 h-3.5" />
                              </button>

                              {/* Dropdown position selector */}
                              <select
                                value={rankIndex}
                                onChange={(e) => handleSetArticleRank(art.id, Number(e.target.value))}
                                className="bg-slate-900 border border-cyan-700/50 text-cyan-200 rounded-lg px-2 py-1 text-xs cursor-pointer font-bold focus:outline-none"
                                title={isAr ? 'تحديد الترتيب بدقة' : 'Set rank'}
                              >
                                {articlesList.map((_, rIdx) => (
                                  <option key={rIdx + 1} value={rIdx + 1}>
                                    {isAr ? `ترتيب #${rIdx + 1}` : `Rank #${rIdx + 1}`}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          {/* Action Toolbar */}
                          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                            
                            {/* Archive Toggle Button */}
                            <button
                              type="button"
                              onClick={() => handleToggleArchiveArticle(art.id, art.title)}
                              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                                art.isArchived
                                  ? 'bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-600/70 text-emerald-300'
                                  : 'bg-amber-950/80 hover:bg-amber-900 border border-amber-600/70 text-amber-300'
                              }`}
                              title={art.isArchived ? (isAr ? 'إلغاء الأرشفة وإعادة النشر' : 'Restore') : (isAr ? 'أرشفة المنشور' : 'Archive')}
                            >
                              {art.isArchived ? (
                                <>
                                  <ArchiveRestore className="w-3.5 h-3.5" />
                                  <span>{isAr ? 'إلغاء الأرشفة' : 'Restore'}</span>
                                </>
                              ) : (
                                <>
                                  <Archive className="w-3.5 h-3.5" />
                                  <span>{isAr ? 'أرشفة' : 'Archive'}</span>
                                </>
                              )}
                            </button>

                            <div className="flex items-center gap-1.5">
                              {/* Duplicate Article Button */}
                              <button
                                type="button"
                                onClick={() => handleDuplicateArticle(art.id)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
                                title={isAr ? 'استنساخ المنشور' : 'Duplicate'}
                              >
                                <Copy className="w-3.5 h-3.5" />
                              </button>

                              {/* Edit Article */}
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingArticle({ ...art });
                                  setIsArticleFormOpen(true);
                                }}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
                                title={isAr ? 'تعديل المنشور والمحتوى' : 'Edit'}
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              {/* Delete Article */}
                              <button
                                type="button"
                                onClick={() => handleDeleteArticle(art.id, art.title)}
                                className="p-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 transition cursor-pointer"
                                title={isAr ? 'حذف المنشور نهائياً' : 'Delete'}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                          </div>
                        </div>

                      </div>
                    );
                  })}
              </div>

            </div>
          )}

          {/* =================================================================
              TAB 3: SERVICES MANAGEMENT
              ================================================================= */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800">
                <span className="text-xs font-bold text-slate-300">
                  {isAr ? 'إجمالي الخدمات المسجلة في الموقع:' : 'Registered Services:'} {servicesList.length}
                </span>
                <button
                  onClick={() => {
                    setEditingService({
                      id: `srv-${Date.now()}`,
                      title: '',
                      category: 'programming',
                      categoryName: 'خدمات برمجية',
                      shortDesc: '',
                      fullDesc: '',
                      estimatedTime: 'فوري',
                      successRate: '99%',
                      guarantee: 'ضمان شامل 100%',
                      steps: [
                        { title: 'الخطوة 1', description: 'تأكيد الطلب واستلام الهاتف' }
                      ],
                      requirements: ['رقم الجهاز IMEI'],
                      features: ['سرعة التنفيذ', 'سرية وأمان']
                    });
                    setIsServiceFormOpen(true);
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isAr ? 'إضافة خدمة جديدة' : 'Add New Service'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {servicesList.map(srv => (
                  <div key={srv.id} className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-800 text-cyan-300">
                          {srv.categoryName}
                        </span>
                        <span className="text-[10px] text-emerald-400 font-bold">{srv.successRate}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{srv.title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2">{srv.shortDesc}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">⏱️ {srv.estimatedTime}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setEditingService({ ...srv });
                            setIsServiceFormOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteService(srv.id, srv.title)}
                          className="p-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 transition cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =================================================================
              TAB: THEME & LIVE DESIGN CUSTOMIZATION (FULL MASTER PRIVILEGES)
              ================================================================= */}
          {activeTab === 'theme' && (
            <div className="space-y-6 max-w-5xl mx-auto">
              
              {/* Top Banner */}
              <div className="bg-gradient-to-r from-purple-950/60 via-slate-900 to-indigo-950/60 p-5 rounded-3xl border border-purple-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-purple-900/60 border border-purple-700/60 flex items-center justify-center text-purple-300">
                      <Palette className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <span>{isAr ? 'تخصيص وتغيير تصميم وألوان الموقع بالكامل' : 'Theme & Color Customizer'}</span>
                        <span className="text-[10px] bg-purple-500/30 text-purple-200 border border-purple-400/50 px-2 py-0.5 rounded-full font-mono">
                          MASTER CONTROL
                        </span>
                      </h3>
                      <p className="text-xs text-purple-200/80">
                        {isAr ? 'اختر ثيماً ملكياً جاهزاً بضغطة زر واحدة، أو عدّل الألوان والأزرار والخلفيات بدقة.' : 'Pick a preset theme or customize all website colors and fonts.'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                  <button
                    type="button"
                    onClick={handleResetTheme}
                    className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold transition cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{isAr ? 'استعادة الافتراضي' : 'Reset'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveCustomTheme}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-purple-900/50 transition cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>{isAr ? 'حفظ وتطبيق التصميم' : 'Save Theme'}</span>
                  </button>
                </div>
              </div>

              {/* 1. Theme Presets Grid */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>{isAr ? '1. قوالب الألوان الملكية الجاهزة (تطبيق فوري بضغطة واحدة)' : '1. One-Click Theme Presets'}</span>
                  </h4>
                  <span className="text-xs text-slate-400">
                    {isAr ? 'اضغط على أي قالب لمعاينته وتطبيقه فوراً' : 'Click any preset to apply'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {Object.entries(THEME_PRESETS).map(([key, item]) => {
                    const isCurrent = themeSettings.presetThemeId === key;
                    const pTheme = item.theme;
                    return (
                      <div
                        key={key}
                        onClick={() => handleApplyPresetTheme(key)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                          isCurrent
                            ? 'bg-purple-950/40 border-purple-400 ring-2 ring-purple-500/50 shadow-lg shadow-purple-950/50 scale-[1.01]'
                            : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-white">{isAr ? item.name : item.nameEn}</span>
                            {isCurrent && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-600 text-white flex items-center gap-1 shadow-sm">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>{isAr ? 'نشط الآن' : 'Active'}</span>
                              </span>
                            )}
                          </div>

                          {/* Color Palette Bubbles */}
                          <div className="flex items-center gap-2 mb-3">
                            <div className="space-y-1 text-center">
                              <div 
                                className="w-8 h-8 rounded-xl shadow-inner border border-white/20" 
                                style={{ backgroundColor: pTheme.headerFooterBg }}
                                title="الهيدر والفوتر"
                              />
                              <span className="text-[9px] text-slate-400 block">{isAr ? 'الهيدر' : 'Header'}</span>
                            </div>

                            <div className="space-y-1 text-center">
                              <div 
                                className="w-8 h-8 rounded-xl shadow-inner border border-white/20" 
                                style={{ background: `linear-gradient(135deg, ${pTheme.primaryColor}, ${pTheme.primaryGradientEnd})` }}
                                title="الأزرار الرئيسية"
                              />
                              <span className="text-[9px] text-slate-400 block">{isAr ? 'الزر' : 'Button'}</span>
                            </div>

                            <div className="space-y-1 text-center">
                              <div 
                                className="w-8 h-8 rounded-xl shadow-inner border border-white/20" 
                                style={{ background: `linear-gradient(135deg, ${pTheme.bodyBgStart}, ${pTheme.bodyBgEnd})` }}
                                title="الخلفية الفاتحة"
                              />
                              <span className="text-[9px] text-slate-400 block">{isAr ? 'الخلفية' : 'Body'}</span>
                            </div>

                            <div className="space-y-1 text-center">
                              <div 
                                className="w-8 h-8 rounded-xl shadow-inner border border-white/20" 
                                style={{ backgroundColor: pTheme.secondaryAccent }}
                                title="أيقونات الخدمات"
                              />
                              <span className="text-[9px] text-slate-400 block">{isAr ? 'الأيقونة' : 'Icon'}</span>
                            </div>

                            <div className="space-y-1 text-center">
                              <div 
                                className="w-8 h-8 rounded-xl shadow-inner border border-white/20" 
                                style={{ backgroundColor: pTheme.androidGreen }}
                                title="زر الأندرويد الأخضر"
                              />
                              <span className="text-[9px] text-slate-400 block">APK</span>
                            </div>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                          <span>الخط: {pTheme.fontFamily}</span>
                          <span className="text-purple-400 font-bold hover:underline">{isAr ? 'تطبيق الثيم' : 'Apply'} ←</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. Custom Color Pickers */}
              <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-cyan-400" />
                    <span>{isAr ? '2. تخصيص الألوان بدقة (ألوان مخصصة لكل جزء بالموقع)' : '2. Detailed Custom Color Pickers'}</span>
                  </h4>
                  <span className="text-xs text-slate-400">
                    {isAr ? 'يمكنك اختيار أي لون عبر لوحة الألوان أو كتابة كود Hex' : 'Pick visually or type Hex'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  
                  {/* Header & Footer */}
                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-200">
                        {isAr ? 'خلفية الهيدر والفوتر' : 'Header & Footer Bg'}
                      </label>
                      <span className="text-[10px] text-slate-400 font-mono">{themeSettings.headerFooterBg}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={themeSettings.headerFooterBg}
                        onChange={(e) => {
                          const updated = { ...themeSettings, headerFooterBg: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="w-10 h-10 rounded-xl cursor-pointer bg-transparent border-0 p-0"
                      />
                      <input
                        type="text"
                        value={themeSettings.headerFooterBg}
                        onChange={(e) => {
                          const updated = { ...themeSettings, headerFooterBg: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Primary Color Start */}
                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-200">
                        {isAr ? 'لون الزر الأساسي (بداية التدرج)' : 'Primary Button (Start)'}
                      </label>
                      <span className="text-[10px] text-slate-400 font-mono">{themeSettings.primaryColor}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={themeSettings.primaryColor}
                        onChange={(e) => {
                          const updated = { ...themeSettings, primaryColor: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="w-10 h-10 rounded-xl cursor-pointer bg-transparent border-0 p-0"
                      />
                      <input
                        type="text"
                        value={themeSettings.primaryColor}
                        onChange={(e) => {
                          const updated = { ...themeSettings, primaryColor: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Primary Color End */}
                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-200">
                        {isAr ? 'نهاية تدرج الزر الأساسي' : 'Primary Button (End)'}
                      </label>
                      <span className="text-[10px] text-slate-400 font-mono">{themeSettings.primaryGradientEnd}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={themeSettings.primaryGradientEnd}
                        onChange={(e) => {
                          const updated = { ...themeSettings, primaryGradientEnd: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="w-10 h-10 rounded-xl cursor-pointer bg-transparent border-0 p-0"
                      />
                      <input
                        type="text"
                        value={themeSettings.primaryGradientEnd}
                        onChange={(e) => {
                          const updated = { ...themeSettings, primaryGradientEnd: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Body Background Start */}
                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-200">
                        {isAr ? 'خلفية الموقع (أعلى الصفحة)' : 'Body Background (Top)'}
                      </label>
                      <span className="text-[10px] text-slate-400 font-mono">{themeSettings.bodyBgStart}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={themeSettings.bodyBgStart}
                        onChange={(e) => {
                          const updated = { ...themeSettings, bodyBgStart: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="w-10 h-10 rounded-xl cursor-pointer bg-transparent border-0 p-0"
                      />
                      <input
                        type="text"
                        value={themeSettings.bodyBgStart}
                        onChange={(e) => {
                          const updated = { ...themeSettings, bodyBgStart: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Body Background End */}
                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-200">
                        {isAr ? 'خلفية الموقع (أسفل الصفحة)' : 'Body Background (Bottom)'}
                      </label>
                      <span className="text-[10px] text-slate-400 font-mono">{themeSettings.bodyBgEnd}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={themeSettings.bodyBgEnd}
                        onChange={(e) => {
                          const updated = { ...themeSettings, bodyBgEnd: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="w-10 h-10 rounded-xl cursor-pointer bg-transparent border-0 p-0"
                      />
                      <input
                        type="text"
                        value={themeSettings.bodyBgEnd}
                        onChange={(e) => {
                          const updated = { ...themeSettings, bodyBgEnd: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Secondary Accent Icon */}
                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-200">
                        {isAr ? 'أيقونات الخدمات الدائرية' : 'Circular Icon Accent'}
                      </label>
                      <span className="text-[10px] text-slate-400 font-mono">{themeSettings.secondaryAccent}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={themeSettings.secondaryAccent}
                        onChange={(e) => {
                          const updated = { ...themeSettings, secondaryAccent: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="w-10 h-10 rounded-xl cursor-pointer bg-transparent border-0 p-0"
                      />
                      <input
                        type="text"
                        value={themeSettings.secondaryAccent}
                        onChange={(e) => {
                          const updated = { ...themeSettings, secondaryAccent: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Android Green */}
                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-200">
                        {isAr ? 'زر الأندرويد والـ APK الأخضر' : 'Android Button Green'}
                      </label>
                      <span className="text-[10px] text-slate-400 font-mono">{themeSettings.androidGreen}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={themeSettings.androidGreen}
                        onChange={(e) => {
                          const updated = { ...themeSettings, androidGreen: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="w-10 h-10 rounded-xl cursor-pointer bg-transparent border-0 p-0"
                      />
                      <input
                        type="text"
                        value={themeSettings.androidGreen}
                        onChange={(e) => {
                          const updated = { ...themeSettings, androidGreen: e.target.value, presetThemeId: 'custom' as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none"
                      />
                    </div>
                  </div>

                </div>
              </div>

              {/* 3. Typography & Card Style */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Font Family */}
                <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Type className="w-4 h-4 text-emerald-400" />
                    <span>{isAr ? '3. نوع الخط العربي للموقع' : '3. Arabic Font Family'}</span>
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Cairo', 'Tajawal', 'Almarai'] as const).map(font => (
                      <button
                        key={font}
                        type="button"
                        onClick={() => {
                          const updated = { ...themeSettings, fontFamily: font };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className={`p-3 rounded-2xl border text-center transition cursor-pointer ${
                          themeSettings.fontFamily === font
                            ? 'bg-purple-950/60 border-purple-500 text-purple-200 font-black ring-1 ring-purple-400/50'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <div className="text-sm">{font}</div>
                        <div className="text-[10px] text-slate-500 mt-1">
                          {font === 'Cairo' ? 'الافتراضي الهندسي' : font === 'Tajawal' ? 'العصري المقروء' : 'المؤسسي الواضح'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card Corner Radius */}
                <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-400" />
                    <span>{isAr ? '4. زوايا وانحناء الكروت' : '4. Card Corner Radius'}</span>
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'rounded-xl', label: 'ناعم (12px)', sub: 'rounded-xl' },
                      { id: 'rounded-2xl', label: 'عصري (16px)', sub: 'rounded-2xl' },
                      { id: 'rounded-3xl', label: 'عريض (24px)', sub: 'rounded-3xl' }
                    ].map(rad => (
                      <button
                        key={rad.id}
                        type="button"
                        onClick={() => {
                          const updated = { ...themeSettings, cardRadius: rad.id as any };
                          setThemeSettings(updated);
                          saveTheme(updated);
                        }}
                        className={`p-3 rounded-2xl border text-center transition cursor-pointer ${
                          themeSettings.cardRadius === rad.id
                            ? 'bg-purple-950/60 border-purple-500 text-purple-200 font-black ring-1 ring-purple-400/50'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <div className="text-xs font-bold">{rad.label}</div>
                        <div className="text-[10px] text-slate-500 mt-1 font-mono">{rad.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* 5. Live Interactive Preview */}
              <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Eye className="w-4 h-4 text-blue-400" />
                    <span>{isAr ? '5. معاينة حية وفورية لتصميم الموقع بالألوان الحالية' : '5. Live Theme Preview'}</span>
                  </h4>
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{isAr ? 'معاينة متزامنة' : 'Live Sync'}</span>
                  </span>
                </div>

                <div 
                  className="p-5 sm:p-8 rounded-3xl border border-slate-700/80 shadow-2xl space-y-6"
                  style={{
                    background: `linear-gradient(180deg, ${themeSettings.bodyBgStart} 0%, ${themeSettings.bodyBgEnd} 100%)`
                  }}
                >
                  {/* Mock Mini Header */}
                  <div 
                    className="p-3.5 rounded-2xl shadow-md flex items-center justify-between text-white"
                    style={{ backgroundColor: themeSettings.headerFooterBg }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div 
                        className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-white shadow-sm"
                        style={{ background: `linear-gradient(135deg, ${themeSettings.primaryColor}, ${themeSettings.primaryGradientEnd})` }}
                      >
                        R
                      </div>
                      <span className="font-bold text-sm">متجر رقيب برو</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs opacity-90">
                      <span>الرئيسية</span>
                      <span>الخدمات</span>
                      <span>تطبيق APK</span>
                    </div>
                  </div>

                  {/* Mock Service Card */}
                  <div 
                    className={`bg-white border border-[#DBEAFE] p-5 shadow-[0_4px_20px_rgba(37,99,235,0.08)] max-w-sm mx-auto space-y-3 ${themeSettings.cardRadius}`}
                  >
                    <div className="flex items-center justify-between">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm"
                        style={{ backgroundColor: themeSettings.secondaryAccent }}
                      >
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <span 
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: themeSettings.androidGreen }}
                      >
                        APK متاح
                      </span>
                    </div>

                    <h5 className="font-bold text-[#0F172A] text-sm">فك شفرات الهواتف والشبكات الرسمية</h5>
                    <p className="text-xs text-[#64748B]">معاينة شكل بطاقة الخدمة بالألوان والخط المحدد.</p>

                    <div className="pt-2 flex items-center gap-2">
                      <button
                        type="button"
                        className="flex-1 py-2 px-3 rounded-xl text-white text-xs font-bold transition shadow-md"
                        style={{ background: `linear-gradient(135deg, ${themeSettings.primaryColor}, ${themeSettings.primaryGradientEnd})` }}
                      >
                        طلب الخدمة
                      </button>
                      <button
                        type="button"
                        className="py-2 px-2.5 rounded-xl text-white text-xs font-bold shadow-sm"
                        style={{ backgroundColor: themeSettings.androidGreen }}
                      >
                        <Smartphone className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* =================================================================
              TAB 4: CUSTOMER ORDERS & INQUIRIES
              ================================================================= */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white">{isAr ? 'سجل طلبات واستفسارات العملاء' : 'Customer Service Requests'}</h3>
                  <p className="text-xs text-slate-400">{isAr ? 'الطلبات المرسلة عبر الموقع مع إمكانية الرد الفوري بالواتساب' : 'Track and reply to customer orders directly'}</p>
                </div>
              </div>

              <div className="space-y-3">
                {ordersList.map(ord => (
                  <div key={ord.id} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-white text-sm">👤 {ord.clientName}</span>
                        <span className="text-xs font-mono text-cyan-400">📱 {ord.clientPhone}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          ord.status === 'completed' 
                            ? 'bg-emerald-950 border border-emerald-800 text-emerald-300'
                            : ord.status === 'in_progress'
                            ? 'bg-cyan-950 border border-cyan-800 text-cyan-300'
                            : 'bg-amber-950 border border-amber-800 text-amber-300'
                        }`}>
                          {ord.status === 'completed' ? 'مكتمل' : ord.status === 'in_progress' ? 'قيد التنفيذ' : 'جديد'}
                        </span>
                        <span className="text-[10px] text-slate-400">📅 {ord.date}</span>
                      </div>
                      <div className="text-xs font-semibold text-slate-200">
                        🛠️ {ord.serviceTitle}
                      </div>
                      <p className="text-xs text-slate-400">
                        📝 {ord.details}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                      <a
                        href={`https://wa.me/967${ord.clientPhone.replace(/\D/g, '')}?text=${encodeURIComponent(`مرحباً أخي ${ord.clientName}، بخصوص طلبك في موقع رقيب (${ord.serviceTitle}):`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-950 hover:bg-emerald-900 border border-emerald-700/60 text-emerald-300 text-xs font-bold transition"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{isAr ? 'رد واتساب' : 'WhatsApp'}</span>
                      </a>

                      <select
                        value={ord.status}
                        onChange={(e) => {
                          updateOrderStatus(ord.id, e.target.value as any);
                          refreshData();
                          showToast(isAr ? 'تم تحديث حالة الطلب' : 'Status updated');
                        }}
                        className="bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-white"
                      >
                        <option value="pending">{isAr ? 'قيد الانتظار' : 'Pending'}</option>
                        <option value="in_progress">{isAr ? 'جاري المعالجة' : 'In Progress'}</option>
                        <option value="completed">{isAr ? 'تم الإنجاز بنجاح' : 'Completed'}</option>
                      </select>

                      <button
                        onClick={() => {
                          if (confirm(isAr ? 'حذف هذا الطلب؟' : 'Delete order?')) {
                            deleteOrder(ord.id);
                            refreshData();
                          }
                        }}
                        className="p-2 rounded-xl bg-rose-950/70 hover:bg-rose-900 text-rose-300 transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* =================================================================
              TAB 5: APP & SYSTEM SETTINGS
              ================================================================= */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl mx-auto space-y-6">
              
              <form onSubmit={handleSaveSettings} className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-5">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                  <Settings className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-base font-bold text-white">
                    {isAr ? 'إعدادات تطبيق رقيب وروابط التحميل الرئيسية' : 'Raqeeb App & Security Settings'}
                  </h3>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    {isAr ? 'رابط تحميل تطبيق رقيب الأساسي APK (MediaFire أو غيره)' : 'Main Raqeeb APK Download URL'}
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={settings.apkDownloadUrl}
                    onChange={(e) => setSettings({ ...settings, apkDownloadUrl: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-cyan-400 font-mono"
                    required
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    {isAr ? 'هذا هو الرابط الرئيسي الذي يتم تحميل التطبيق منه عبر جميع أزرار الموقع وشاشات التحميل.' : 'This URL powers all download buttons across the entire website.'}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    {isAr ? 'رقم هاتف المالك وواتساب للتواصل' : 'Owner Phone & WhatsApp'}
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settings.ownerPhone}
                    onChange={(e) => setSettings({ ...settings, ownerPhone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-emerald-400 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    {isAr ? 'اسم الموقع والعلامة التجارية' : 'Website & Brand Name'}
                  </label>
                  <input
                    type="text"
                    value={settings.appName || ''}
                    onChange={(e) => setSettings({ ...settings, appName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white"
                    placeholder="متجر رقيب برو"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    {isAr ? 'الوصف الفرعي والشعار' : 'Brand Slogan & Tagline'}
                  </label>
                  <input
                    type="text"
                    value={settings.appSlogan || ''}
                    onChange={(e) => setSettings({ ...settings, appSlogan: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white"
                    placeholder="خدمات فك الشفرات، استرداد البيانات والحسابات والتسويق الرقمي"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    {isAr ? 'نص رسالة الواتساب التلقائية عند طلب خدمة' : 'Default WhatsApp Order Message'}
                  </label>
                  <textarea
                    rows={2}
                    value={settings.whatsappGreeting || ''}
                    onChange={(e) => setSettings({ ...settings, whatsappGreeting: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-xs text-white resize-none"
                    placeholder="السلام عليكم مركز رقيب، أود الاستفسار وطلب إحدى خدمات البرمجة أو التسويق"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    {isAr ? 'نص شارة الترحيب العلوية في الهيدر (Hero Badge)' : 'Hero Badge Text'}
                  </label>
                  <input
                    type="text"
                    value={settings.heroBadgeText || ''}
                    onChange={(e) => setSettings({ ...settings, heroBadgeText: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-cyan-300"
                    placeholder="المركز التقني والتجاري الأول في اليمن"
                  />
                </div>

                {/* Numbers and Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 bg-slate-950 rounded-2xl border border-slate-800">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">
                      {isAr ? 'العمليات المنجزة' : 'Orders Done'}
                    </label>
                    <input
                      type="text"
                      value={settings.statsOrdersCompleted || ''}
                      onChange={(e) => setSettings({ ...settings, statsOrdersCompleted: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-cyan-400 font-mono"
                      placeholder="+9,850"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">
                      {isAr ? 'نسبة النجاح' : 'Success Rate'}
                    </label>
                    <input
                      type="text"
                      value={settings.statsSuccessRate || ''}
                      onChange={(e) => setSettings({ ...settings, statsSuccessRate: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-emerald-400 font-mono"
                      placeholder="100%"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">
                      {isAr ? 'توفر الدعم' : 'Support Hours'}
                    </label>
                    <input
                      type="text"
                      value={settings.statsSupportAvailability || ''}
                      onChange={(e) => setSettings({ ...settings, statsSupportAvailability: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-purple-400 font-mono"
                      placeholder="24/7"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    {isAr ? 'أكواد تفعيل التطبيق المصرحة (PIN المكون من 4 أرقام - مفصول بفاصلة)' : 'Valid 4-digit PIN codes (comma separated)'}
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settings.validPins.join(', ')}
                    onChange={(e) => setSettings({ 
                      ...settings, 
                      validPins: e.target.value.split(',').map(s => s.trim()).filter(Boolean) 
                    })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white font-mono tracking-wider"
                    required
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    {isAr ? 'الأكواد الحالية المعتمدة: 2029 (رئيسي للمالك) و 7855 (احتياطي)' : 'Current PINs: 2029 (Master) & 7855 (Backup)'}
                  </p>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/20 transition cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>{isAr ? 'حفظ وتطبيق جميع الإعدادات فوراً' : 'Save and Apply Settings'}</span>
                  </button>
                </div>

              </form>

            </div>
          )}

          {/* =================================================================
              TAB 6: BACKUP & RESTORE
              ================================================================= */}
          {activeTab === 'backup' && (
            <div className="max-w-xl mx-auto space-y-6">
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-6 text-center">
                <div className="w-14 h-14 rounded-2xl bg-cyan-950 border border-cyan-800 flex items-center justify-center mx-auto text-cyan-400">
                  <Database className="w-7 h-7" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white">{isAr ? 'تصدير واستيراد قاعدة بيانات الموقع' : 'Database Backup & Restore'}</h3>
                  <p className="text-xs text-slate-400">
                    {isAr ? 'يمكنك تحميل نسخة كاملة من المقالات، التطبيقات، الألعاب، الخدمات والطلبات بصيغة JSON واستعادتها في أي وقت.' : 'Download complete JSON backup and restore it anytime.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={handleExportJSON}
                    className="py-3 px-4 rounded-xl bg-cyan-950 hover:bg-cyan-900 border border-cyan-700/60 text-cyan-300 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isAr ? 'تصدير نسخة احتياطية (JSON)' : 'Export JSON Backup'}</span>
                  </button>

                  <label className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4 text-emerald-400" />
                    <span>{isAr ? 'استيراد نسخة احتياطية' : 'Import JSON Backup'}</span>
                    <input 
                      type="file" 
                      accept=".json" 
                      onChange={handleImportJSON} 
                      className="hidden" 
                    />
                  </label>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  <button
                    onClick={handleResetDefaults}
                    className="text-xs text-rose-400 hover:text-rose-300 font-bold transition cursor-pointer"
                  >
                    {isAr ? '⚠️ استعادة بيانات المصنع الافتراضية' : '⚠️ Reset to Factory Defaults'}
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* =================================================================
              TAB: PROMO & SOCIAL MEDIA AD STUDIO
              ================================================================= */}
          {activeTab === 'promo' && (
            <MarketingPromoStudio
              lang={lang}
              servicesList={servicesList}
              apksList={apksList}
              ownerPhone={settings.ownerPhone || '785502919'}
              onShowToast={showToast}
            />
          )}

        </div>

      </div>

      {/* =====================================================================
          FORM MODAL: ADD / EDIT APK (APPS & GAMES)
          ===================================================================== */}
      {isApkFormOpen && editingApk && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div 
            className="relative w-full max-w-2xl bg-slate-900 rounded-3xl border border-cyan-500/50 shadow-2xl p-6 sm:p-7 space-y-5 text-right my-auto max-h-[90vh] overflow-y-auto"
            dir={isAr ? 'rtl' : 'ltr'}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-cyan-400" />
                <span>{editingApk.title ? (isAr ? 'تعديل تطبيق / لعبة APK' : 'Edit APK') : (isAr ? 'إضافة ورفع تطبيق أو لعبة أندرويد APK' : 'Add New Android APK')}</span>
              </h3>
              <button
                onClick={() => setIsApkFormOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveApk} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'اسم التطبيق / اللعبة' : 'App / Game Title'} *</label>
                  <input
                    type="text"
                    value={editingApk.title || ''}
                    onChange={(e) => setEditingApk({ ...editingApk, title: e.target.value })}
                    placeholder={isAr ? 'مثال: تطبيق رقيب برو v2.3' : 'e.g. Raqeeb Pro v2.3'}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'نوع التصنيف' : 'Category'} *</label>
                  <select
                    value={editingApk.category || 'apps'}
                    onChange={(e) => setEditingApk({ 
                      ...editingApk, 
                      category: e.target.value as ApkCategory,
                      categoryName: e.target.value === 'games' ? 'ألعاب الأندرويد' : e.target.value === 'tools' ? 'أدوات الصيانة والبرمجة' : e.target.value === 'security' ? 'أدوات الأمان والحماية' : 'تطبيقات الأندرويد'
                    })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  >
                    <option value="apps">{isAr ? '📱 تطبيق أندرويد أساسي' : 'Android App'}</option>
                    <option value="games">{isAr ? '🎮 لعبة أندرويد (APK Game)' : 'Android Game'}</option>
                    <option value="tools">{isAr ? '🛠️ أدوات صيانة وبرمجة وفك شفرات' : 'Tools & Unlock'}</option>
                    <option value="security">{isAr ? '🛡️ حماية وأمن سيبراني' : 'Security Tool'}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'رقم الإصدار' : 'Version'}</label>
                  <input
                    type="text"
                    value={editingApk.version || 'v2.2'}
                    onChange={(e) => setEditingApk({ ...editingApk, version: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'حجم الملف' : 'File Size'}</label>
                  <input
                    type="text"
                    value={editingApk.size || '18 MB'}
                    onChange={(e) => setEditingApk({ ...editingApk, size: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'نوع الحزمة' : 'Package'}</label>
                  <select
                    value={editingApk.packageType || 'apk'}
                    onChange={(e) => setEditingApk({ ...editingApk, packageType: e.target.value as any })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  >
                    <option value="apk">APK (Direct Install)</option>
                    <option value="xapk">XAPK Bundle</option>
                  </select>
                </div>
              </div>

              {/* Download URL */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'رابط تحميل ملف الـ APK المباشر (MediaFire أو غيره)' : 'Direct APK Download URL'} *</label>
                <input
                  type="url"
                  dir="ltr"
                  value={editingApk.downloadUrl || ''}
                  onChange={(e) => setEditingApk({ ...editingApk, downloadUrl: e.target.value })}
                  placeholder="https://www.mediafire.com/file/.../app.apk/file"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-cyan-400 font-mono"
                  required
                />
              </div>

              {/* Icon Image Upload (File or URL) */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-300">
                  {isAr ? 'أيقونة التطبيق (رفع صورة من جهازك أو إدخال رابط)' : 'App Icon (Upload File or Enter URL)'}
                </label>
                
                <div className="flex items-center gap-3">
                  {editingApk.icon && (
                    <ApkIconRenderer
                      iconValue={editingApk.icon}
                      alt="Icon Preview"
                      className="w-14 h-14"
                    />
                  )}
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      dir="ltr"
                      value={editingApk.icon || ''}
                      onChange={(e) => setEditingApk({ ...editingApk, icon: e.target.value })}
                      placeholder="https://..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 font-mono"
                    />
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-800 text-cyan-300 text-xs font-bold cursor-pointer transition">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{isAr ? 'اختر صورة من جهازك' : 'Upload Image File'}</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => handleImageFileUpload(e, (base64) => setEditingApk(prev => prev ? { ...prev, icon: base64 } : null))}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'وصف التطبيق / اللعبة' : 'Description'}</label>
                <textarea
                  rows={3}
                  value={editingApk.description || ''}
                  onChange={(e) => setEditingApk({ ...editingApk, description: e.target.value })}
                  placeholder={isAr ? 'اكتب وصفاً جذاباً للتطبيق ومزاياه...' : 'Describe features...'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>

              {/* Features list */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {isAr ? 'أهم مميزات التطبيق (مفصولة بفاصلة)' : 'Features (Comma separated)'}
                </label>
                <input
                  type="text"
                  value={editingApk.features ? editingApk.features.join(', ') : ''}
                  onChange={(e) => setEditingApk({ 
                    ...editingApk, 
                    features: e.target.value.split(',').map(f => f.trim()).filter(Boolean) 
                  })}
                  placeholder={isAr ? 'تحميل مباشر, مجاني بالكامل, يدعم أندرويد 14' : 'Direct download, free, Android 14'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsApkFormOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/25 cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{isAr ? 'حفظ ونشر في المتجر فوراً' : 'Save & Publish'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          FORM MODAL: ADD / EDIT ARTICLE & IMAGE UPLOAD
          ===================================================================== */}
      {isArticleFormOpen && editingArticle && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div 
            className="relative w-full max-w-2xl bg-slate-900 rounded-3xl border border-cyan-500/50 shadow-2xl p-6 sm:p-7 space-y-5 text-right my-auto max-h-[90vh] overflow-y-auto"
            dir={isAr ? 'rtl' : 'ltr'}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                <span>{editingArticle.title ? (isAr ? 'تعديل المنشور / المقال' : 'Edit Article') : (isAr ? 'إضافة منشور جديد مع رفع الصور' : 'Add New Article with Image Upload')}</span>
              </h3>
              <button
                onClick={() => setIsArticleFormOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveArticle} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'عنوان المقال / المنشور' : 'Article Title'} *</label>
                <input
                  type="text"
                  value={editingArticle.title || ''}
                  onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                  placeholder={isAr ? 'اكتب عنواناً جذاباً ومعبراً...' : 'Enter title...'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'التصنيف' : 'Category'}</label>
                  <select
                    value={editingArticle.category || 'programming'}
                    onChange={(e) => setEditingArticle({ 
                      ...editingArticle, 
                      category: e.target.value as ServiceCategory,
                      categoryName: e.target.value === 'data_recovery' ? 'استرداد البيانات والملفات' : e.target.value === 'unlocking' ? 'فك الشفرات والأجهزة' : e.target.value === 'screen_locks' ? 'فك الإقفال وحماية الهواتف' : 'برمجة وتطوير الأنظمة'
                    })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  >
                    <option value="data_recovery">{isAr ? 'استرداد البيانات والملفات' : 'Data Recovery'}</option>
                    <option value="unlocking">{isAr ? 'فك الشفرات والأجهزة' : 'Carrier Unlock'}</option>
                    <option value="screen_locks">{isAr ? 'فك الإقفال وحماية الهواتف' : 'Screen Locks'}</option>
                    <option value="programming">{isAr ? 'برمجة وتطوير الأنظمة' : 'Programming'}</option>
                    <option value="marketing">{isAr ? 'تسويق رقمي وإعلانات' : 'Marketing'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'اسم الكاتب' : 'Author'}</label>
                  <input
                    type="text"
                    value={editingArticle.author || 'مشرف رقيب'}
                    onChange={(e) => setEditingArticle({ ...editingArticle, author: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              {/* IMAGE UPLOAD WITH PREVIEW */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <label className="block text-xs font-bold text-slate-300 flex items-center justify-between">
                  <span>{isAr ? 'صورة المقال (رفع صورة من الكمبيوتر/الهاتف أو رابط)' : 'Article Image (Upload or URL)'}</span>
                  <span className="text-[10px] text-cyan-400">{isAr ? 'صورة واضحة وذات جودة عالية' : 'High quality'}</span>
                </label>

                {editingArticle.image && (
                  <div className="relative h-44 rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
                    <img 
                      src={editingArticle.image} 
                      alt="Preview" 
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-0.5 rounded text-[10px] text-white">
                      {isAr ? 'معاينة الصورة الحالية' : 'Current preview'}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={editingArticle.image || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-300 font-mono"
                  />

                  <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold cursor-pointer transition shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isAr ? 'رفع صورة من جهازك' : 'Upload File'}</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => handleImageFileUpload(e, (base64) => setEditingArticle(prev => prev ? { ...prev, image: base64 } : null))}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'ملخص المقال' : 'Summary'} *</label>
                <textarea
                  rows={2}
                  value={editingArticle.summary || ''}
                  onChange={(e) => setEditingArticle({ ...editingArticle, summary: e.target.value })}
                  placeholder={isAr ? 'نبذة مختصرة تظهر في بطاقة المقال...' : 'Short summary...'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'نص المقال الرئيسي' : 'Main Content'}</label>
                <textarea
                  rows={4}
                  value={editingArticle.contentSections?.[0]?.body || ''}
                  onChange={(e) => setEditingArticle({ 
                    ...editingArticle, 
                    contentSections: [{ heading: 'تفاصيل الموضوع', body: e.target.value }] 
                  })}
                  placeholder={isAr ? 'اكتب الشرح والمحتوى الكامل هنا...' : 'Full article body...'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white leading-relaxed"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsArticleFormOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/25 cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{isAr ? 'نشر وتحديث المقال' : 'Save & Publish'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          FORM MODAL: ADD / EDIT SERVICE
          ===================================================================== */}
      {isServiceFormOpen && editingService && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div 
            className="relative w-full max-w-xl bg-slate-900 rounded-3xl border border-cyan-500/50 shadow-2xl p-6 sm:p-7 space-y-4 text-right my-auto max-h-[90vh] overflow-y-auto"
            dir={isAr ? 'rtl' : 'ltr'}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                <span>{editingService.title ? (isAr ? 'تعديل الخدمة' : 'Edit Service') : (isAr ? 'إضافة خدمة جديدة' : 'Add New Service')}</span>
              </h3>
              <button
                onClick={() => setIsServiceFormOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'عنوان الخدمة' : 'Title'} *</label>
                <input
                  type="text"
                  value={editingService.title || ''}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'الوصف المختصر' : 'Short Description'}</label>
                <textarea
                  rows={2}
                  value={editingService.shortDesc || ''}
                  onChange={(e) => setEditingService({ ...editingService, shortDesc: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'الوقت المقدر' : 'Time'}</label>
                  <input
                    type="text"
                    value={editingService.estimatedTime || 'فوري'}
                    onChange={(e) => setEditingService({ ...editingService, estimatedTime: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">{isAr ? 'نسبة النجاح' : 'Success Rate'}</label>
                  <input
                    type="text"
                    value={editingService.successRate || '99%'}
                    onChange={(e) => setEditingService({ ...editingService, successRate: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsServiceFormOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'حفظ الخدمة' : 'Save Service'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
