import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Modal from '@/components/base/Modal';

interface Product {
  id: string;
  name_ar: string;
  name_en: string;
  base_price: number;
  category_id: string;
  is_available: boolean;
  is_featured: boolean;
  image_url: string;
  description_ar: string;
  spice_level: number;
  prep_time_min: number;
}

interface ProductCategory {
  id: string;
  name_ar: string;
}

const EMPTY_FORM = {
  name_ar: '',
  name_en: '',
  description_ar: '',
  description_en: '',
  base_price: '',
  category_id: '',
  spice_level: '1',
  prep_time_min: '15',
  is_available: true,
  is_featured: false,
  image_url: '',
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const { data, error: dbErr } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (dbErr) throw dbErr;
      setProducts((data as Product[]) || []);
    } catch (err: any) {
      setError(err?.message || '');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = () => {
    supabase
      .from('product_categories')
      .select('id, name_ar')
      .order('sort_order')
      .then(({ data }) => {
        if (data) setCategories(data as ProductCategory[]);
      });
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const toggleActive = async (product: Product) => {
    const { error: dbErr } = await supabase
      .from('products')
      .update({ is_available: !product.is_available })
      .eq('id', product.id);

    if (!dbErr) {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? { ...p, is_available: !p.is_available } : p)));
    }
  };

  const openAddModal = () => {
    setForm(EMPTY_FORM);
    setFormError('');
    setSuccessMsg('');
    setModalOpen(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    setForm((prev) => ({
      ...prev,
      [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSuccessMsg('');

    if (!form.name_ar.trim() || !form.name_en.trim()) {
      setFormError('اسم المنتج بالعربي والإنجليزي مطلوب');
      return;
    }
    if (!form.base_price || Number(form.base_price) <= 0) {
      setFormError('السعر الأساسي مطلوب');
      return;
    }

    setSubmitting(true);
    const { error: dbErr } = await supabase.from('products').insert({
      name_ar: form.name_ar.trim(),
      name_en: form.name_en.trim(),
      description_ar: form.description_ar.trim() || null,
      description_en: form.description_en.trim() || null,
      base_price: Number(form.base_price),
      category_id: form.category_id || null,
      spice_level: Number(form.spice_level) || 1,
      prep_time_min: Number(form.prep_time_min) || 15,
      is_available: form.is_available,
      is_featured: form.is_featured,
      image_url: form.image_url.trim() || null,
      sort_order: 0,
    });

    setSubmitting(false);

    if (dbErr) {
      setFormError(dbErr.message || 'حدث خطأ أثناء الإضافة');
      return;
    }

    setSuccessMsg('تمت إضافة المنتج بنجاح!');
    setModalOpen(false);
    fetchProducts();
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="space-y-4">
      {successMsg && (
        <div className="px-4 py-2.5 bg-green-50 border border-green-200 rounded-md text-sm font-body text-green-700 flex items-center gap-2">
          <i className="ri-checkbox-circle-line" />
          {successMsg}
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-heading font-bold text-foreground-950">
          {products.length} منتج
        </h2>
        <div className="flex items-center gap-3">
          {error && <span className="text-xs text-accent-500">{error}</span>}
          <button
            onClick={openAddModal}
            className="flex items-center gap-1.5 px-3 py-2 rounded-md bg-primary-500 text-background-50 text-xs font-label font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-add-line" />
            إضافة منتج
          </button>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-background-50 rounded-lg border border-background-200/70 p-12 text-center">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-3">
            <i className="ri-restaurant-line text-xl text-foreground-400" />
          </div>
          <p className="text-sm text-foreground-500 font-body">لا توجد منتجات</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-background-50 rounded-lg border border-background-200/70 overflow-hidden group">
              <div className="h-36 bg-background-100 relative">
                {product.image_url ? (
                  <img src={product.image_url} alt={product.name_ar} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-foreground-300">
                    <i className="ri-image-line text-3xl" />
                  </div>
                )}
                <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-label font-semibold ${
                  product.is_available ? 'bg-green-100 text-green-700' : 'bg-foreground-100 text-foreground-500'
                }`}>
                  {product.is_available ? 'نشط' : 'غير نشط'}
                </span>
                {product.is_featured && (
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-label font-semibold bg-accent-100 text-accent-600">
                    مميز
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-sm font-heading font-bold text-foreground-950">{product.name_ar}</h3>
                <p className="text-xs text-foreground-400 font-body mt-0.5">{product.name_en}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-base font-heading font-bold text-foreground-950">{product.base_price} ج</span>
                  <button
                    onClick={() => toggleActive(product)}
                    className={`px-3 py-1 rounded text-xs font-label font-medium transition-colors cursor-pointer ${
                      product.is_available
                        ? 'bg-accent-50 text-accent-600 hover:bg-accent-100'
                        : 'bg-primary-100 text-primary-600 hover:bg-primary-200'
                    }`}
                  >
                    {product.is_available ? 'تعطيل' : 'تفعيل'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Product Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="إضافة منتج جديد">
        <form onSubmit={handleSubmit} className="space-y-4" data-readdy-form="">
          {formError && (
            <div className="px-4 py-2.5 bg-accent-50 border border-accent-200 rounded-md text-sm font-body text-accent-600">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">الاسم بالعربي *</label>
              <input type="text" name="name_ar" value={form.name_ar} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="فراخ مشوية" />
            </div>
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">الاسم بالإنجليزي *</label>
              <input type="text" name="name_en" value={form.name_en} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="Grilled Chicken" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">القسم</label>
            <select name="category_id" value={form.category_id} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 cursor-pointer">
              <option value="">اختر القسم</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name_ar}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">السعر الأساسي (ج) *</label>
            <input type="number" name="base_price" value={form.base_price} onChange={handleChange} min="0" step="0.01" className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="١٢٠" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">مستوى الحرارة (١-٤)</label>
              <select name="spice_level" value={form.spice_level} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 cursor-pointer">
                <option value="1">١ — بدون</option>
                <option value="2">٢ — خفيف</option>
                <option value="3">٣ — متوسط</option>
                <option value="4">٤ — حار</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">وقت التحضير (دقيقة)</label>
              <input type="number" name="prep_time_min" value={form.prep_time_min} onChange={handleChange} min="5" max="120" className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">وصف بالعربي</label>
            <textarea name="description_ar" value={form.description_ar} onChange={handleChange} maxLength={500} rows={2} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 resize-none" placeholder="وصف قصير للمنتج..." />
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">وصف بالإنجليزي</label>
            <textarea name="description_en" value={form.description_en} onChange={handleChange} maxLength={500} rows={2} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 resize-none" placeholder="Short product description..." />
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">رابط الصورة</label>
            <input type="text" name="image_url" value={form.image_url} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="https://..." />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="is_available" checked={form.is_available} onChange={(e) => setForm((prev) => ({ ...prev, is_available: e.target.checked }))} className="w-4 h-4 rounded border-background-300 text-primary-500 focus:ring-primary-400 cursor-pointer" />
              <span className="text-sm font-body text-foreground-700">متاح للطلب</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={(e) => setForm((prev) => ({ ...prev, is_featured: e.target.checked }))} className="w-4 h-4 rounded border-background-300 text-primary-500 focus:ring-primary-400 cursor-pointer" />
              <span className="text-sm font-body text-foreground-700">منتج مميز</span>
            </label>
          </div>

          {/* anti-spam honeypot */}
          <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
            <input type="text" name="website_alt" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary-500 text-background-50 text-sm font-label font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-background-50 border-t-transparent rounded-full animate-spin" />
                  جاري الإضافة...
                </>
              ) : (
                <>
                  <i className="ri-check-line" />
                  إضافة المنتج
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-md border border-background-200 text-sm font-label font-medium text-foreground-600 hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              إلغاء
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}