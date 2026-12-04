"use client";

import React, { useState, useEffect, useCallback } from 'react';
import schemaSql from './schemaText';
import {
  DEFAULT_SITE_SLUG,
  authenticateUser,
  baseSiteConfig,
  buildClientShareMessage,
  clearSupabaseConfig,
  createNewWebsite,
  deleteWebsite,
  fetchAllWebsites,
  fetchWebsiteBySlug,
  generateWebsiteSlots,
  getSavedSession,
  getSupabaseConfig,
  mergeWithDefaultConfig,
  saveClientAccess,
  saveSession,
  saveSupabaseConfig,
  saveWebsiteConfig,
  syncLocalSitesToSupabase,
  testSupabaseConnection,
  updateOwnPassword,
  updateSuperAdminPassword,
  verifySavedSession,
} from './siteStore';
import './admin.css';

const CONFIG_TABS = [
  { id: 'identity', label: '01. Brand, Logo & Hero' },
  { id: 'contact-info', label: '02. Phone, Email & Legal Info' },
  { id: 'about', label: '03. About, Services & FAQs' },
  { id: 'contact-page', label: '04. Contact Us Section' },
  { id: 'footer', label: '05. Footer Section' },
  { id: 'products', label: '06. Products Catalog' },
  { id: 'account', label: '07. Account & Password' },
];

const SUPER_ADMIN_TABS = [
  { id: 'directory', label: 'All Websites' },
  { id: 'access', label: 'Client Access' },
  { id: 'database', label: 'Supabase Connection' },
];

function toTelFormat(displayStr) {
  const trimmed = String(displayStr || '').trim();
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  return trimmed.includes('+') ? `+${digits}` : digits;
}

function toWhatsAppDigits(displayStr) {
  return String(displayStr || '').replace(/\D/g, '');
}

export default function AdminPanel({ onExitAdmin }) {
  const [session, setSession] = useState(null);
  const [verifyingSession, setVerifyingSession] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);

  const [websites, setWebsites] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState('');
  const [activeTab, setActiveTab] = useState('identity');
  const [draftConfig, setDraftConfig] = useState(() => mergeWithDefaultConfig({}));
  const [draftDomain, setDraftDomain] = useState('');
  const [loadingSites, setLoadingSites] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null); // { type: 'info' | 'error', text: string }

  // New Website Modal
  const [showNewModal, setShowNewModal] = useState(false);
  const [newSiteForm, setNewSiteForm] = useState({
    companyName: '',
    slug: '',
    domain: '',
    cloneFromSlug: '',
    clientEmail: '',
    clientPassword: '',
  });

  // Client Access Form State
  const [accessSlug, setAccessSlug] = useState('');
  const [accessEmail, setAccessEmail] = useState('');
  const [accessPassword, setAccessPassword] = useState('');
  const [copiedSlug, setCopiedSlug] = useState('');

  // Super Admin Password Change
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });

  // Supabase Settings State
  const [sbUrl, setSbUrl] = useState('');
  const [sbKey, setSbKey] = useState('');
  const [sbStatus, setSbStatus] = useState('');
  const [showSql, setShowSql] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [showSecondaryPhone, setShowSecondaryPhone] = useState(false);

  // New Product Form State
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    sku: '',
    price: '',
    description: '',
    image: '',
    featured: true,
  });

  const showNotice = useCallback((text, type = 'info') => {
    setNotice({ text, type });
  }, []);

  const loadWorkspaceData = useCallback(
    async (currentSession) => {
      if (!currentSession) return;
      setLoadingSites(true);
      try {
        if (currentSession.role === 'client') {
          const site = await fetchWebsiteBySlug(currentSession.assignedSlug);
          setWebsites([site]);
          setSelectedSlug(site.slug);
          setDraftConfig(mergeWithDefaultConfig(site.config));
          setDraftDomain(site.domain || '');
        } else {
          const all = await fetchAllWebsites();
          setWebsites(all);
          const urlSite = new URLSearchParams(window.location.search).get('site');
          const preferred =
            all.find((w) => w.slug === selectedSlug) ||
            all.find((w) => w.slug === urlSite) ||
            all.find((w) => w.slug === DEFAULT_SITE_SLUG) ||
            all[0];
          if (preferred) {
            setSelectedSlug(preferred.slug);
            setDraftConfig(mergeWithDefaultConfig(preferred.config));
            setDraftDomain(preferred.domain || '');
            setAccessSlug((prev) => prev || preferred.slug);
          }
        }
      } catch (err) {
        showNotice(err.message || 'Failed to load website data.', 'error');
      } finally {
        setLoadingSites(false);
      }
    },
    [selectedSlug, showNotice]
  );

  useEffect(() => {
    let cancelled = false;
    const cfg = getSupabaseConfig();
    setSbUrl(cfg.url);
    setSbKey(cfg.anonKey);
    const initial = getSavedSession();
    if (!initial) {
      setSession(null);
      setVerifyingSession(false);
      return () => {};
    }
    verifySavedSession(initial).then((verified) => {
      if (cancelled) return;
      if (verified) {
        setSession(verified);
        if (verified.role === 'client') {
          setSelectedSlug(verified.assignedSlug || '');
        }
      } else {
        setSession(null);
      }
      setVerifyingSession(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (session && !verifyingSession) {
      loadWorkspaceData(session);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, verifyingSession]);

  useEffect(() => {
    if (!accessSlug || websites.length === 0) return;
    const target = websites.find((w) => w.slug === accessSlug);
    if (target) {
      setAccessEmail(target.clientEmail || '');
      setAccessPassword(target.clientAccessCode || '');
    }
  }, [accessSlug, websites]);

  const handleSelectWebsite = (slug) => {
    if (session?.role !== 'super_admin') return;
    const target = websites.find((w) => w.slug === slug);
    if (!target) return;
    setSelectedSlug(target.slug);
    setDraftConfig(mergeWithDefaultConfig(target.config));
    setDraftDomain(target.domain || '');
    setNotice(null);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginBusy(true);
    try {
      const res = await authenticateUser(loginEmail, loginPassword);
      if (!res.ok) {
        setLoginError(res.error || 'Authentication failed.');
      } else {
        setSession(res.user);
        setVerifyingSession(false);
        setActiveTab('identity');
        if (res.user.role === 'client') {
          setSelectedSlug(res.user.assignedSlug || '');
        }
        setLoginPassword('');
      }
    } catch (err) {
      setLoginError(err.message || 'Unable to sign in.');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleSignOut = () => {
    saveSession(null);
    setSession(null);
    setNotice(null);
  };

  const updateConfigField = (path, value) => {
    setDraftConfig((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const parts = path.split('.');
      let ref = next;
      for (let i = 0; i < parts.length - 1; i += 1) {
        if (!ref[parts[i]] || typeof ref[parts[i]] !== 'object') {
          ref[parts[i]] = {};
        }
        ref = ref[parts[i]];
      }
      ref[parts[parts.length - 1]] = value;
      return next;
    });
  };

  const updateAboutCard = (index, field, value) => {
    setDraftConfig((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const cards = Array.isArray(next.about?.cards) ? [...next.about.cards] : [];
      cards[index] = { ...(cards[index] || {}), [field]: value };
      next.about = { ...(next.about || {}), cards };
      return next;
    });
  };

  const updateHeroCard = (index, field, value) => {
    setDraftConfig((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const heroCards = Array.isArray(next.heroCards) ? [...next.heroCards] : [];
      heroCards[index] = { ...(heroCards[index] || {}), [field]: value };
      next.heroCards = heroCards;
      return next;
    });
  };

  const persistDraftConfig = async (nextConfig, successMsg) => {
    setDraftConfig(nextConfig);
    if (!session) return;
    const targetSlug = session.role === 'client' ? session.assignedSlug : selectedSlug;
    if (!targetSlug) return;
    setSaving(true);
    try {
      const res = await saveWebsiteConfig(
        targetSlug,
        nextConfig,
        session.role === 'super_admin' ? { domain: draftDomain } : {},
        session
      );
      setWebsites((prev) => prev.map((w) => (w.slug === targetSlug ? res.website : w)));
      showNotice(successMsg);
    } catch (err) {
      showNotice(err.message || 'Saved locally, but failed to sync to Supabase.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleAddProduct = async () => {
    const name = String(newProduct.name || '').trim();
    if (!name) {
      showNotice('Please enter a product name before adding.', 'error');
      return;
    }
    const item = {
      id: `prod-${Date.now()}`,
      name,
      category: String(newProduct.category || 'Consumer Goods').trim(),
      sku: String(newProduct.sku || '').trim(),
      price: String(newProduct.price || '').replace(/[^0-9.]/g, '').trim(),
      description: String(newProduct.description || '').trim(),
      image: String(newProduct.image || '/products/studio/item-1.jpg').trim(),
      featured: Boolean(newProduct.featured),
    };
    const nextConfig = {
      ...draftConfig,
      products: [item, ...(Array.isArray(draftConfig.products) ? draftConfig.products : [])],
    };
    setNewProduct({
      name: '',
      category: '',
      sku: '',
      price: '',
      description: '',
      image: '',
      featured: true,
    });
    await persistDraftConfig(nextConfig, `"${name}" added and published to website.`);
  };

  const updateProductField = (index, field, value) => {
    setDraftConfig((prev) => {
      const products = Array.isArray(prev.products) ? [...prev.products] : [];
      if (!products[index]) return prev;
      products[index] = { ...products[index], [field]: value };
      return { ...prev, products };
    });
  };

  const toggleProductFeatured = async (index) => {
    const products = Array.isArray(draftConfig.products) ? [...draftConfig.products] : [];
    if (!products[index]) return;
    const nextFeatured = !products[index].featured;
    products[index] = { ...products[index], featured: nextFeatured };
    const nextConfig = { ...draftConfig, products };
    await persistDraftConfig(
      nextConfig,
      nextFeatured
        ? `"${products[index].name}" is now Featured on the homepage.`
        : `"${products[index].name}" removed from Featured homepage.`
    );
  };

  const removeProductAt = async (index) => {
    const products = Array.isArray(draftConfig.products) ? [...draftConfig.products] : [];
    const removedName = products[index]?.name || 'Product';
    products.splice(index, 1);
    const nextConfig = { ...draftConfig, products };
    await persistDraftConfig(nextConfig, `"${removedName}" removed and website updated.`);
  };

  const optimizeImageFile = (file) =>
    new Promise((resolve, reject) => {
      if (!file) {
        reject(new Error('No file selected.'));
        return;
      }
      if (file.size > 20 * 1024 * 1024) {
        reject(new Error('Image is larger than 20 MB. Please choose a smaller file.'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read the selected image file.'));
      reader.onload = () => {
        const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
        if (!rawDataUrl) {
          reject(new Error('Empty image data.'));
          return;
        }
        // Keep SVG and animated GIF untouched
        if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
          resolve(rawDataUrl);
          return;
        }
        const img = new window.Image();
        img.onload = () => {
          try {
            const maxDim = 1200;
            let { width, height } = img;
            if (width > maxDim || height > maxDim) {
              if (width >= height) {
                height = Math.round((height * maxDim) / width);
                width = maxDim;
              } else {
                width = Math.round((width * maxDim) / height);
                height = maxDim;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = width || 800;
            canvas.height = height || 800;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
              resolve(rawDataUrl);
              return;
            }
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            // WebP preserves PNG transparency while keeping file size small
            let out = canvas.toDataURL('image/webp', 0.85);
            if (!out || !out.startsWith('data:image/webp')) {
              out = canvas.toDataURL('image/jpeg', 0.85);
            }
            resolve(out || rawDataUrl);
          } catch {
            resolve(rawDataUrl);
          }
        };
        img.onerror = () => resolve(rawDataUrl);
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });

  const handleProductImageUpload = async (event, targetIndex = null) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await optimizeImageFile(file);
      if (targetIndex === null) {
        setNewProduct((prev) => ({ ...prev, image: dataUrl }));
        showNotice('Image uploaded and optimized.');
      } else {
        updateProductField(targetIndex, 'image', dataUrl);
        showNotice('Product image updated. Click "Save Changes" to publish.');
      }
    } catch (err) {
      showNotice(err.message || 'Unable to process image.', 'error');
    }
  };

  const handleSectionImageUpload = async (event, applyUrl) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await optimizeImageFile(file);
      applyUrl(dataUrl);
      showNotice('Section image uploaded. Click "Save Changes" to publish.');
    } catch (err) {
      showNotice(err.message || 'Unable to process image.', 'error');
    }
  };

  const updateCategoryCard = (index, field, value) => {
    setDraftConfig((prev) => {
      const cards = Array.isArray(prev.categoryCards) ? [...prev.categoryCards] : [];
      cards[index] = { ...(cards[index] || {}), [field]: value };
      return { ...prev, categoryCards: cards };
    });
  };

  const updateFaqItem = (index, field, value) => {
    setDraftConfig((prev) => {
      const faqSection = { ...(prev.faqSection || {}) };
      const items = Array.isArray(faqSection.items) ? [...faqSection.items] : [];
      items[index] = { ...(items[index] || {}), [field]: value };
      faqSection.items = items;
      return { ...prev, faqSection };
    });
  };

  const addFaqItem = () => {
    setDraftConfig((prev) => {
      const faqSection = { ...(prev.faqSection || {}) };
      const items = Array.isArray(faqSection.items) ? [...faqSection.items] : [];
      items.push({ q: 'New question?', a: 'Answer here...' });
      faqSection.items = items;
      return { ...prev, faqSection };
    });
  };

  const removeFaqItem = (index) => {
    setDraftConfig((prev) => {
      const faqSection = { ...(prev.faqSection || {}) };
      const items = Array.isArray(faqSection.items) ? [...faqSection.items] : [];
      items.splice(index, 1);
      faqSection.items = items;
      return { ...prev, faqSection };
    });
  };

  const updateSocialUrl = (index, url) => {
    setDraftConfig((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const socials = Array.isArray(next.footer?.socials) ? [...next.footer.socials] : [];
      if (socials[index]) {
        socials[index] = { ...socials[index], url };
      }
      next.footer = { ...(next.footer || {}), socials };
      return next;
    });
  };

  const handleCompanyNameChange = (nameVal) => {
    const trimmed = String(nameVal || '');
    const shortVal =
      trimmed.replace(/\s+(LLC|L\.L\.C\.|INC\.?|LTD\.?|CORP\.?)$/i, '').trim() || trimmed;
    const legalVal = trimmed.toUpperCase();
    setDraftConfig((prev) => ({
      ...prev,
      companyName: nameVal,
      shortName: shortVal,
      legalName: legalVal,
    }));
  };

  const handleOwnerNameChange = (fullNameVal) => {
    const parts = String(fullNameVal || '').trim().split(/\s+/).filter(Boolean);
    setDraftConfig((prev) => ({
      ...prev,
      ownerFullName: fullNameVal,
      ownerName: fullNameVal,
      ownerFirstName: parts[0] || '',
      ownerLastName: parts.slice(1).join(' '),
    }));
  };

  const handleMainPhoneChange = (displayVal) => {
    const telVal = toTelFormat(displayVal);
    const digitsVal = toWhatsAppDigits(displayVal);
    setDraftConfig((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const directMatchesPrimary = !showSecondaryPhone || prev.phoneDirect === prev.phonePrimary;
      const waMatchesPrimary =
        !prev.whatsappDisplay ||
        prev.whatsappDisplay === prev.phonePrimary ||
        prev.whatsappNumber === toWhatsAppDigits(prev.phonePrimary);
      next.phonePrimary = displayVal;
      next.phonePrimaryTel = telVal;
      if (directMatchesPrimary) {
        next.phoneDirect = displayVal;
        next.phoneDirectTel = telVal;
      }
      if (waMatchesPrimary) {
        next.whatsappDisplay = displayVal;
        next.whatsappNumber = digitsVal;
      }
      return next;
    });
  };

  const handleDirectPhoneChange = (displayVal) => {
    const telVal = toTelFormat(displayVal);
    setDraftConfig((prev) => ({
      ...prev,
      phoneDirect: displayVal,
      phoneDirectTel: telVal,
    }));
  };

  const handleWhatsAppChange = (displayVal) => {
    const digitsOnly = toWhatsAppDigits(displayVal);
    setDraftConfig((prev) => ({
      ...prev,
      whatsappDisplay: displayVal,
      whatsappNumber: digitsOnly,
    }));
  };

  const handleAddressLineChange = (field, value) => {
    setDraftConfig((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      next.address = { ...(next.address || {}), [field]: value };
      const line1 = field === 'line1' ? value : next.address.line1;
      const line2 = field === 'line2' ? value : next.address.line2;
      next.address.full = [line1, line2].filter(Boolean).join(', ');
      return next;
    });
  };

  const handleSaveCurrentSite = async (e) => {
    if (e) e.preventDefault();
    if (!session) return;
    const targetSlug = session.role === 'client' ? session.assignedSlug : selectedSlug;
    if (!targetSlug) return;
    setSaving(true);
    setNotice(null);
    try {
      let configToSave = draftConfig;
      const pendingName = String(newProduct.name || '').trim();
      if (pendingName) {
        const pendingItem = {
          id: `prod-${Date.now()}`,
          name: pendingName,
          category: String(newProduct.category || 'Consumer Goods').trim(),
          sku: String(newProduct.sku || '').trim(),
          price: String(newProduct.price || '').replace(/[^0-9.]/g, '').trim(),
          description: String(newProduct.description || '').trim(),
          image: String(newProduct.image || '/products/studio/item-1.jpg').trim(),
          featured: Boolean(newProduct.featured),
        };
        configToSave = {
          ...draftConfig,
          products: [pendingItem, ...(Array.isArray(draftConfig.products) ? draftConfig.products : [])],
        };
        setDraftConfig(configToSave);
        setNewProduct({
          name: '',
          category: '',
          sku: '',
          price: '',
          description: '',
          image: '',
          featured: true,
        });
      }

      const res = await saveWebsiteConfig(
        targetSlug,
        configToSave,
        session.role === 'super_admin' ? { domain: draftDomain } : {},
        session
      );
      setWebsites((prev) =>
        prev.map((w) => (w.slug === targetSlug ? res.website : w))
      );
      if (res.supabaseSynced) {
        showNotice(`Saved "${res.website.name}" and synced to Supabase.`);
      } else if (res.supabaseWarning) {
        showNotice(
          `Saved "${res.website.name}" locally. Supabase notice: ${res.supabaseWarning}`
        );
      } else {
        showNotice(`Saved "${res.website.name}" locally.`);
      }
    } catch (err) {
      showNotice(err.message || 'Failed to save changes.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleCreateWebsite = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const created = await createNewWebsite(newSiteForm, session);
      const updated = await fetchAllWebsites();
      setWebsites(updated);
      setSelectedSlug(created.slug);
      setDraftConfig(mergeWithDefaultConfig(created.config));
      setDraftDomain(created.domain || '');
      setAccessSlug(created.slug);
      setShowNewModal(false);
      setNewSiteForm({
        companyName: '',
        slug: '',
        domain: '',
        cloneFromSlug: '',
        clientEmail: '',
        clientPassword: '',
      });
      setActiveTab('identity');
      showNotice(`Created website "${created.name}" (${created.slug}).`);
    } catch (err) {
      showNotice(err.message || 'Could not create website.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleGenerate20Slots = async () => {
    setSaving(true);
    try {
      const created = await generateWebsiteSlots(20, session);
      const updated = await fetchAllWebsites();
      setWebsites(updated);
      showNotice(
        created.length > 0
          ? `Initialized ${created.length} new website slots. Total websites: ${updated.length}.`
          : `Directory already contains ${updated.length} websites.`
      );
    } catch (err) {
      showNotice(err.message || 'Could not generate slots.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteWebsite = async (slug) => {
    if (!window.confirm(`Delete website "${slug}" and its client login?`)) return;
    setSaving(true);
    try {
      const next = await deleteWebsite(slug, session);
      setWebsites(next);
      if (selectedSlug === slug && next[0]) {
        handleSelectWebsite(next[0].slug);
      }
      showNotice(`Deleted website "${slug}".`);
    } catch (err) {
      showNotice(err.message || 'Failed to delete website.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveClientAccess = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await saveClientAccess(
        {
          slug: accessSlug,
          clientEmail: accessEmail,
          clientPassword: accessPassword,
        },
        session
      );
      const updated = await fetchAllWebsites();
      setWebsites(updated);
      showNotice(
        res.supabaseSynced
          ? `Client access updated for "${res.slug}" and synced to Supabase.`
          : `Client access updated locally for "${res.slug}".`
      );
    } catch (err) {
      showNotice(err.message || 'Failed to update client access.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyAccess = async (website) => {
    const text = buildClientShareMessage(website);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSlug(website.slug);
      setTimeout(() => setCopiedSlug(''), 2200);
    } catch (err) {
      showNotice('Clipboard permission denied. Copy manually from the form.', 'error');
    }
  };

  const handleUpdateOwnPassword = async (e) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) {
      showNotice('New password and confirmation do not match.', 'error');
      return;
    }
    setSaving(true);
    try {
      const nextSession = await updateOwnPassword(
        pwForm.current,
        pwForm.next,
        session
      );
      setSession(nextSession);
      setPwForm({ current: '', next: '', confirm: '' });
      showNotice('Your login password has been updated.');
    } catch (err) {
      showNotice(err.message || 'Could not update password.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateSuperPassword = async (e) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) {
      showNotice('New password and confirmation do not match.', 'error');
      return;
    }
    setSaving(true);
    try {
      const nextSession = await updateSuperAdminPassword(
        pwForm.current,
        pwForm.next,
        session
      );
      setSession(nextSession);
      setPwForm({ current: '', next: '', confirm: '' });
      showNotice('Super Admin password updated.');
    } catch (err) {
      showNotice(err.message || 'Could not update password.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleRegisterCurrentSite = async () => {
    if (!session || session.role !== 'super_admin') return;
    setSaving(true);
    try {
      const res = await saveWebsiteConfig(
        DEFAULT_SITE_SLUG,
        baseSiteConfig,
        {
          domain: 'rehmanglobaltradingllc.com',
          name: baseSiteConfig.companyName,
          clientEmail: baseSiteConfig.email,
        },
        session
      );
      const updated = await fetchAllWebsites();
      setWebsites(updated);
      setSelectedSlug(res.website.slug);
      setDraftConfig(mergeWithDefaultConfig(res.website.config));
      setDraftDomain(res.website.domain || '');
      setAccessSlug(res.website.slug);
      setActiveTab('identity');
      showNotice(`Connected "${res.website.name}" (${res.website.slug}) to the Multi-Website Panel!`);
    } catch (err) {
      showNotice(err.message || 'Could not register website.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleLogoFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 512 * 1024) {
      showNotice('Logo file must be under 500 KB (or paste an image URL).', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateConfigField('logo', reader.result);
        showNotice('Logo loaded. Click "Save Changes" to publish.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAndTestSupabase = async (e) => {
    e.preventDefault();
    saveSupabaseConfig(sbUrl, sbKey);
    setSbStatus('Testing connection...');
    const result = await testSupabaseConnection();
    setSbStatus(result.message);
    if (result.ok) {
      showNotice(result.message);
      loadWorkspaceData(session);
    } else {
      showNotice(result.message, 'error');
    }
  };

  const handleSyncToSupabase = async () => {
    setSaving(true);
    try {
      const res = await syncLocalSitesToSupabase(session);
      setSbStatus(`Synced ${res.syncedCount} websites to Supabase.`);
      showNotice(`Uploaded ${res.syncedCount} websites and client credentials to Supabase.`);
    } catch (err) {
      showNotice(err.message || 'Sync failed. Verify SQL schema is installed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleClearSupabaseOverride = () => {
    clearSupabaseConfig();
    const cfg = getSupabaseConfig();
    setSbUrl(cfg.url);
    setSbKey(cfg.anonKey);
    setSbStatus('Cleared local Supabase override.');
    showNotice('Cleared saved Supabase URL/Key.');
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(schemaSql);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2200);
    } catch (err) {
      showNotice('Unable to copy SQL automatically.', 'error');
    }
  };

  // -------------------------------------------------------------------------
  // Render: Session Verification & Login Gate
  // -------------------------------------------------------------------------
  if (verifyingSession) {
    return (
      <div className="adm-root">
        <div className="adm-login-wrap">
          <div className="adm-login-card" style={{ textAlign: 'center', padding: '36px 24px' }}>
            <div className="adm-login-eyebrow">Multi-Website Control Plane</div>
            <h1 className="adm-login-title">Verifying Session</h1>
            <p className="adm-login-subtitle">Checking credentials with server...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    const sbConfigured = getSupabaseConfig().configured;
    return (
      <div className="adm-root">
        <div className="adm-login-wrap">
          <div className="adm-login-card">
            <div className="adm-login-header">
              <div className="adm-login-eyebrow">Multi-Website Control Plane</div>
              <h1 className="adm-login-title">Admin Panel Sign In</h1>
              <p className="adm-login-subtitle">
                Enter your Super Admin or Client credentials to manage website settings.
              </p>
            </div>

            {loginError && (
              <div className="adm-notice adm-notice-error" style={{ marginBottom: '16px' }}>
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="adm-field">
                <label className="adm-label">Email Address</label>
                <input
                  type="email"
                  required
                  className="adm-input"
                  placeholder="Enter your email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </div>

              <div className="adm-field">
                <label className="adm-label">Password</label>
                <input
                  type="password"
                  required
                  className="adm-input"
                  placeholder="Enter password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={loginBusy}
                className="adm-btn adm-btn-primary adm-btn-full"
                style={{ marginTop: '4px' }}
              >
                {loginBusy ? 'Verifying...' : 'Sign In'}
              </button>
            </form>

            <div className="adm-login-footer">
              <span>Storage: {sbConfigured ? 'Supabase Connected' : 'Local Storage Mode'}</span>
              {onExitAdmin && (
                <button
                  type="button"
                  onClick={() => onExitAdmin()}
                  className="adm-btn adm-btn-secondary adm-btn-sm"
                >
                  Back to Website
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isSuperAdmin = session.role === 'super_admin';
  const currentWebsite = websites.find((w) => w.slug === selectedSlug);
  const isDefaultSiteConnected = websites.some((w) => w.slug === DEFAULT_SITE_SLUG);
  const isConfigTab = CONFIG_TABS.some((t) => t.id === activeTab);
  const sbConfig = getSupabaseConfig();

  return (
    <div className="adm-root">
      {/* Top Bar */}
      <header className="adm-topbar">
        <div className="adm-topbar-left">
          <div className="adm-brand-block">
            <span className="adm-brand-title">Control Panel</span>
            <span className="adm-role-tag">
              {isSuperAdmin ? 'Super Admin' : 'Client Access'}
            </span>
          </div>

          <div className="adm-divider-v" />

          {isSuperAdmin ? (
            <div className="adm-switcher-group">
              <select
                aria-label="Select website"
                className="adm-select-switcher"
                value={selectedSlug}
                onChange={(e) => handleSelectWebsite(e.target.value)}
              >
                {websites.map((site) => (
                  <option key={site.slug} value={site.slug}>
                    {site.name} ({site.domain || site.slug})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '13px' }}>
                {currentWebsite?.name || selectedSlug}
              </span>
              {currentWebsite?.domain && (
                <span className="adm-mono" style={{ fontSize: '12px', color: '#71717a' }}>
                  {currentWebsite.domain}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="adm-topbar-right">
          <span className="adm-user-label adm-mono">{session.email}</span>
          {onExitAdmin && (
            <button
              type="button"
              className="adm-btn adm-btn-secondary"
              onClick={() => onExitAdmin(selectedSlug)}
            >
              <span>View Live Website</span>
            </button>
          )}
          {isConfigTab && (
            <button
              type="button"
              disabled={saving || loadingSites}
              className="adm-btn adm-btn-primary"
              onClick={handleSaveCurrentSite}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          )}
          <button
            type="button"
            className="adm-btn adm-btn-secondary"
            onClick={handleSignOut}
          >
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="adm-shell">
        {/* Sidebar Navigation */}
        <aside className="adm-sidebar">
          <div className="adm-nav-group">
            <div className="adm-nav-group-label">Website Settings</div>
            {CONFIG_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`adm-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="adm-nav-item-inner">
                  <span>{tab.label}</span>
                </span>
              </button>
            ))}
          </div>

          {isSuperAdmin && (
            <div className="adm-nav-group">
              <div className="adm-nav-group-label">Platform Management</div>
              {SUPER_ADMIN_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`adm-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="adm-nav-item-inner">
                    <span>{tab.label}</span>
                  </span>
                  {tab.id === 'directory' && (
                    <span className="adm-nav-count">{websites.length}</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </aside>

        {/* Active Panel Content */}
        <main className="adm-main">
          {isSuperAdmin && !loadingSites && websites.length > 0 && !isDefaultSiteConnected && (
            <div className="adm-notice" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <span>
                <strong>Rehman Global Trading LLC</strong> is not yet added to your shared Supabase directory. Connect it now alongside your other websites.
              </span>
              <button
                type="button"
                disabled={saving}
                className="adm-btn adm-btn-primary adm-btn-sm"
                onClick={handleRegisterCurrentSite}
              >
                {saving ? 'Connecting...' : 'Connect Rehman Global Trading LLC'}
              </button>
            </div>
          )}

          {notice && (
            <div className={`adm-notice ${notice.type === 'error' ? 'adm-notice-error' : ''}`}>
              <span>{notice.text}</span>
              <button
                type="button"
                className="adm-btn adm-btn-secondary adm-btn-sm"
                onClick={() => setNotice(null)}
              >
                Dismiss
              </button>
            </div>
          )}

          {/* 01. Brand, Logo & Hero */}
          {activeTab === 'identity' && (
            <form onSubmit={handleSaveCurrentSite} className="adm-card">
              <div className="adm-card-header">
                <div>
                  <h2 className="adm-card-title">01. Brand, Logo &amp; Hero</h2>
                  <p className="adm-card-subtitle">
                    Controls the Navbar logo, Hero headline, Hero photo, Feature Banner photo, and 3 Hero tags for AKR RUBIS LLC.
                  </p>
                </div>
                <span className="adm-status-pill adm-mono">slug: {selectedSlug}</span>
              </div>

              <div className="adm-form-grid">
                <div className="adm-field">
                  <label className="adm-label">1.1 Company Name</label>
                  <input
                    className="adm-input"
                    placeholder="AKR RUBIS LLC"
                    value={draftConfig.companyName || ''}
                    onChange={(e) => handleCompanyNameChange(e.target.value)}
                  />
                  <span className="adm-help">
                    Shown in Navbar Logo, Hero, About Us, Contact Us &amp; Footer
                  </span>
                </div>

                <div className="adm-field">
                  <label className="adm-label">1.2 Tagline</label>
                  <input
                    className="adm-input"
                    placeholder="Amazon FBA Wholesale & E-Commerce"
                    value={draftConfig.tagline || ''}
                    onChange={(e) => updateConfigField('tagline', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">1.2b Managing Member / Owner Name</label>
                  <input
                    className="adm-input"
                    placeholder="Akram Satti"
                    value={draftConfig.ownerFullName || draftConfig.ownerName || ''}
                    onChange={(e) => handleOwnerNameChange(e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">1.3 Primary Phone Number</label>
                  <input
                    className="adm-input"
                    placeholder="+966 54 520 4158"
                    value={draftConfig.phonePrimary || ''}
                    onChange={(e) => handleMainPhoneChange(e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">1.4 Hero Sub-Label</label>
                  <input
                    className="adm-input"
                    placeholder="AKR RUBIS LLC • Amazon FBA Wholesale"
                    value={draftConfig.eyebrowStandard || ''}
                    onChange={(e) => updateConfigField('eyebrowStandard', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">1.5 Hero Main Heading</label>
                  <input
                    className="adm-input"
                    placeholder="Authorized Brand Wholesale"
                    value={draftConfig.heroTitle ?? ''}
                    onChange={(e) => updateConfigField('heroTitle', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">1.6 Hero Subtitle</label>
                  <textarea
                    className="adm-textarea"
                    rows={2}
                    value={draftConfig.heroSubtitle || ''}
                    onChange={(e) => updateConfigField('heroSubtitle', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">1.7a Hero Background Image</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input
                      className="adm-input adm-mono"
                      style={{ flex: 1 }}
                      placeholder="/images/hero.jpg"
                      value={draftConfig.heroImage || ''}
                      onChange={(e) => updateConfigField('heroImage', e.target.value)}
                    />
                    <label className="adm-btn adm-btn-secondary adm-btn-sm" style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}>
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*,.png,.jpg,.jpeg,.webp,.gif,.svg,.avif"
                        onChange={(e) => handleSectionImageUpload(e, (url) => updateConfigField('heroImage', url))}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>
                </div>

                <div className="adm-field">
                  <label className="adm-label">1.7b Full-Width Feature Banner Image</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input
                      className="adm-input adm-mono"
                      style={{ flex: 1 }}
                      placeholder="/images/banner-scrub.jpg"
                      value={draftConfig.bannerImage || ''}
                      onChange={(e) => updateConfigField('bannerImage', e.target.value)}
                    />
                    <label className="adm-btn adm-btn-secondary adm-btn-sm" style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}>
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*,.png,.jpg,.jpeg,.webp,.gif,.svg,.avif"
                        onChange={(e) => handleSectionImageUpload(e, (url) => updateConfigField('bannerImage', url))}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">1.7c Custom Logo URL or Upload (Optional)</label>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      className="adm-input adm-mono"
                      style={{ flex: 1, minWidth: '220px' }}
                      placeholder="https://.../logo.svg or upload image"
                      value={draftConfig.logo || ''}
                      onChange={(e) => updateConfigField('logo', e.target.value)}
                    />
                    <label className="adm-btn adm-btn-secondary adm-btn-sm" style={{ cursor: 'pointer' }}>
                      <span>Upload Logo File</span>
                      <input
                        type="file"
                        accept="image/*,.png,.jpg,.jpeg,.webp,.svg"
                        onChange={handleLogoFileUpload}
                        style={{ display: 'none' }}
                      />
                    </label>
                    {draftConfig.logo && (
                      <button
                        type="button"
                        className="adm-btn adm-btn-secondary adm-btn-sm"
                        onClick={() => updateConfigField('logo', '')}
                      >
                        Reset Default
                      </button>
                    )}
                  </div>
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label" style={{ marginBottom: '4px' }}>
                    1.8 Hero Floating Card Tags (3 Pills)
                  </label>
                  <div className="adm-form-grid" style={{ gap: '12px' }}>
                    {[0, 1, 2].map((idx) => {
                      const hc = draftConfig.heroCards?.[idx] || { title: '', subtitle: '' };
                      return (
                        <div key={idx} className="adm-subblock">
                          <div className="adm-subblock-title">Tag 0{idx + 1}</div>
                          <input
                            className="adm-input"
                            placeholder="Tag label"
                            value={hc.title || ''}
                            onChange={(e) => updateHeroCard(idx, 'title', e.target.value)}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {isSuperAdmin && (
                  <div className="adm-field adm-field-full">
                    <label className="adm-label">1.9 Assigned Custom Domain</label>
                    <input
                      className="adm-input adm-mono"
                      placeholder="example.com"
                      value={draftDomain}
                      onChange={(e) => setDraftDomain(e.target.value)}
                    />
                    <span className="adm-help">
                      Used to auto-detect this website when hosted under its custom domain.
                    </span>
                  </div>
                )}
              </div>
            </form>
          )}

          {/* 02. Phone, Email & Details */}
          {activeTab === 'contact-info' && (
            <form onSubmit={handleSaveCurrentSite} className="adm-card">
              <div className="adm-card-header">
                <div>
                  <h2 className="adm-card-title">02. Phone, Email &amp; Details</h2>
                  <p className="adm-card-subtitle">
                    Updates your Contact Person, Phone, WhatsApp, and Email across the entire Rehman Global Trading LLC website.
                  </p>
                </div>
              </div>

              <div className="adm-form-grid">
                <div className="adm-field">
                  <label className="adm-label">2.1 Company Name</label>
                  <input
                    className="adm-input"
                    value={draftConfig.companyName || ''}
                    onChange={(e) => handleCompanyNameChange(e.target.value)}
                  />
                  <span className="adm-help">Shown in Contact Us, Navbar &amp; Footer</span>
                </div>

                <div className="adm-field">
                  <label className="adm-label">2.1b Contact Person</label>
                  <input
                    className="adm-input"
                    placeholder="Mr Ateeq Ul Rehman"
                    value={draftConfig.ownerFullName || draftConfig.ownerName || ''}
                    onChange={(e) => handleOwnerNameChange(e.target.value)}
                  />
                  <span className="adm-help">Shown in Contact Us &amp; Footer</span>
                </div>

                <div className="adm-field">
                  <label className="adm-label">2.2 Phone Number</label>
                  <input
                    className="adm-input"
                    placeholder="+92 301 7457786"
                    value={draftConfig.phonePrimary || ''}
                    onChange={(e) => handleMainPhoneChange(e.target.value)}
                  />
                  <span className="adm-help">
                    Auto call link: tel:{draftConfig.phonePrimaryTel || ''}
                  </span>
                </div>

                <div className="adm-field">
                  <label className="adm-label">2.3 WhatsApp Number</label>
                  <input
                    className="adm-input"
                    placeholder="+92 301 7457786"
                    value={draftConfig.whatsappDisplay ?? draftConfig.phonePrimary ?? ''}
                    onChange={(e) => handleWhatsAppChange(e.target.value)}
                  />
                  <span className="adm-help">
                    Mobile Quick Bar WhatsApp link: wa.me/{draftConfig.whatsappNumber || ''}
                  </span>
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">2.4 Email Address</label>
                  <input
                    className="adm-input"
                    placeholder="info@rehmanglobaltradingllc.com"
                    value={draftConfig.email || ''}
                    onChange={(e) => updateConfigField('email', e.target.value)}
                  />
                  <span className="adm-help">
                    Shown in Mobile Menu, Contact Us &amp; Footer
                  </span>
                </div>

                <div className="adm-field">
                  <label className="adm-label">2.5 Business Focus Line 1</label>
                  <input
                    className="adm-input"
                    placeholder="Amazon FBA Wholesale"
                    value={draftConfig.address?.line1 || ''}
                    onChange={(e) => handleAddressLineChange('line1', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">2.6 Business Focus Line 2</label>
                  <input
                    className="adm-input"
                    placeholder="Brand & Distributor Sourcing"
                    value={draftConfig.address?.line2 || ''}
                    onChange={(e) => handleAddressLineChange('line2', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">2.7 Official Website</label>
                  <input
                    className="adm-input"
                    placeholder="www.rehmanglobaltradingllc.com"
                    value={draftConfig.website || ''}
                    onChange={(e) => updateConfigField('website', e.target.value)}
                  />
                </div>
              </div>
            </form>
          )}

          {/* 03. About, Services, Categories & FAQs */}
          {activeTab === 'about' && (
            <form onSubmit={handleSaveCurrentSite} className="adm-card">
              <div className="adm-card-header">
                <div>
                  <h2 className="adm-card-title">03. About Us, Categories, Services &amp; FAQs</h2>
                  <p className="adm-card-subtitle">
                    Edit Spotlight Multi-Direction Heading &amp; Scroll-Highlight Paragraph, Editorial Mission Statement, 2x2 Category Collage, Sticky Service Stack &amp; Folder-Pocket Cards (01–04), and FAQs.
                  </p>
                </div>
              </div>

              <div className="adm-form-grid">
                <div className="adm-field">
                  <label className="adm-label">3.1 About Us Eyebrow</label>
                  <input
                    className="adm-input"
                    placeholder="About Us"
                    value={draftConfig.about?.eyebrow || ''}
                    onChange={(e) => updateConfigField('about.eyebrow', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">3.2 Spotlight Split Heading (Multi-Direction Slide)</label>
                  <input
                    className="adm-input"
                    placeholder="Your Brand Growth Doesn't Stop at Sourcing"
                    value={draftConfig.about?.heading || ''}
                    onChange={(e) => updateConfigField('about.heading', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">3.3 Editorial Statement Quote (with Floating Pills)</label>
                  <textarea
                    className="adm-textarea"
                    rows={3}
                    value={draftConfig.about?.mission || ''}
                    onChange={(e) => updateConfigField('about.mission', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">3.4 Spotlight Scroll-Highlight Paragraph (Grey-to-Black Reveal)</label>
                  <textarea
                    className="adm-textarea"
                    rows={2}
                    value={draftConfig.about?.sourcingNote || ''}
                    onChange={(e) => updateConfigField('about.sourcingNote', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">3.5 Spotlight CTA Button Text</label>
                  <input
                    className="adm-input"
                    placeholder="Explore Catalog"
                    value={draftConfig.about?.ctaButton || ''}
                    onChange={(e) => updateConfigField('about.ctaButton', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">3.6 Feature Bento Card Title</label>
                  <input
                    className="adm-input"
                    placeholder="Your Brand in Safe Hands"
                    value={draftConfig.about?.bannerEyebrow || ''}
                    onChange={(e) => updateConfigField('about.bannerEyebrow', e.target.value)}
                  />
                </div>

                {/* 4 Visual Category Cards */}
                <div className="adm-field adm-field-full">
                  <label className="adm-label" style={{ marginBottom: '4px' }}>
                    3.7 Four Visual Category Collage Cards (Home &amp; Kitchen, Electronics, Personal Care, Home &amp; Wellness)
                  </label>
                  <div className="adm-form-grid" style={{ gap: '12px' }}>
                    {[0, 1, 2, 3].map((idx) => {
                      const cat = draftConfig.categoryCards?.[idx] || { label: '', image: '' };
                      return (
                        <div key={idx} className="adm-subblock">
                          <div className="adm-subblock-title">Category 0{idx + 1}</div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <input
                              className="adm-input"
                              placeholder="Category Label (e.g. Home & Kitchen)"
                              value={cat.label || ''}
                              onChange={(e) => updateCategoryCard(idx, 'label', e.target.value)}
                            />
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                              <input
                                className="adm-input adm-mono"
                                style={{ flex: 1 }}
                                placeholder="/images/prod-tumbler.jpg"
                                value={cat.image || ''}
                                onChange={(e) => updateCategoryCard(idx, 'image', e.target.value)}
                              />
                              <label className="adm-btn adm-btn-secondary adm-btn-sm" style={{ cursor: 'pointer' }}>
                                <span>Upload</span>
                                <input
                                  type="file"
                                  accept="image/*,.png,.jpg,.jpeg,.webp,.gif,.svg,.avif"
                                  onChange={(e) => handleSectionImageUpload(e, (url) => updateCategoryCard(idx, 'image', url))}
                                  style={{ display: 'none' }}
                                />
                              </label>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Services Bento Section */}
                <div className="adm-field">
                  <label className="adm-label">3.8 Services Section Eyebrow</label>
                  <input
                    className="adm-input"
                    placeholder="Scope of Operations"
                    value={draftConfig.about?.servicesEyebrow || ''}
                    onChange={(e) => updateConfigField('about.servicesEyebrow', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">3.9 Services Section Heading</label>
                  <input
                    className="adm-input"
                    placeholder="Our Services"
                    value={draftConfig.about?.servicesHeading || ''}
                    onChange={(e) => updateConfigField('about.servicesHeading', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label" style={{ marginBottom: '4px' }}>
                    3.10 Services Sticky Stack &amp; Folder-Pocket Cards (01 to 04)
                  </label>
                  <div className="adm-form-grid" style={{ gap: '12px' }}>
                    {[0, 1, 2, 3].map((idx) => {
                      const card = draftConfig.about?.cards?.[idx] || { title: '', description: '', badge: '' };
                      return (
                        <div key={idx} className="adm-subblock">
                          <div className="adm-subblock-title">Service 0{idx + 1}</div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <input
                              className="adm-input"
                              placeholder="Service Title"
                              value={card.title || ''}
                              onChange={(e) => updateAboutCard(idx, 'title', e.target.value)}
                            />
                            <input
                              className="adm-input"
                              placeholder="Badge (e.g. Amazon FBA Wholesale)"
                              value={card.badge || ''}
                              onChange={(e) => updateAboutCard(idx, 'badge', e.target.value)}
                            />
                            <textarea
                              className="adm-textarea"
                              rows={2}
                              placeholder="Service Description"
                              value={card.description || ''}
                              onChange={(e) => updateAboutCard(idx, 'description', e.target.value)}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* FAQs Editor */}
                <div className="adm-field">
                  <label className="adm-label">3.11 FAQs Eyebrow</label>
                  <input
                    className="adm-input"
                    value={draftConfig.faqSection?.eyebrow || ''}
                    onChange={(e) => updateConfigField('faqSection.eyebrow', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">3.12 FAQs Heading</label>
                  <input
                    className="adm-input"
                    value={draftConfig.faqSection?.heading || ''}
                    onChange={(e) => updateConfigField('faqSection.heading', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">3.13 FAQs Left Side Image</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input
                      className="adm-input adm-mono"
                      style={{ flex: 1 }}
                      value={draftConfig.faqSection?.image || ''}
                      onChange={(e) => updateConfigField('faqSection.image', e.target.value)}
                    />
                    <label className="adm-btn adm-btn-secondary adm-btn-sm" style={{ cursor: 'pointer' }}>
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*,.png,.jpg,.jpeg,.webp,.gif,.svg,.avif"
                        onChange={(e) => handleSectionImageUpload(e, (url) => updateConfigField('faqSection.image', url))}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>
                </div>

                <div className="adm-field adm-field-full">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <label className="adm-label" style={{ margin: 0 }}>
                      3.14 FAQ Items ({(draftConfig.faqSection?.items || []).length})
                    </label>
                    <button
                      type="button"
                      className="adm-btn adm-btn-secondary adm-btn-sm"
                      onClick={addFaqItem}
                    >
                      + Add FAQ
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {(draftConfig.faqSection?.items || []).map((faq, idx) => (
                      <div key={idx} className="adm-subblock">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span className="adm-subblock-title" style={{ margin: 0 }}>FAQ #{idx + 1}</span>
                          <button
                            type="button"
                            className="adm-btn adm-btn-secondary adm-btn-sm"
                            style={{ color: '#b91c1c' }}
                            onClick={() => removeFaqItem(idx)}
                          >
                            Remove
                          </button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <input
                            className="adm-input"
                            placeholder="Question"
                            value={faq.q || ''}
                            onChange={(e) => updateFaqItem(idx, 'q', e.target.value)}
                          />
                          <textarea
                            className="adm-textarea"
                            rows={2}
                            placeholder="Answer"
                            value={faq.a || ''}
                            onChange={(e) => updateFaqItem(idx, 'a', e.target.value)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </form>
          )}

          {/* 04. Contact Us Section */}
          {activeTab === 'contact-page' && (
            <form onSubmit={handleSaveCurrentSite} className="adm-card">
              <div className="adm-card-header">
                <div>
                  <h2 className="adm-card-title">04. Contact Us Section</h2>
                  <p className="adm-card-subtitle">
                    Matches the Contact Us section: Entity Name, Contact Person, Direct Email, Phone Number, and Inquiry Form.
                  </p>
                </div>
              </div>

              <div className="adm-form-grid">
                <div className="adm-field">
                  <label className="adm-label">4.1 Company Name</label>
                  <input
                    className="adm-input"
                    value={draftConfig.companyName || ''}
                    onChange={(e) => handleCompanyNameChange(e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">4.1b Contact Person</label>
                  <input
                    className="adm-input"
                    placeholder="Mr Ateeq Ul Rehman"
                    value={draftConfig.ownerFullName || draftConfig.ownerName || ''}
                    onChange={(e) => handleOwnerNameChange(e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">4.2 Phone Number</label>
                  <input
                    className="adm-input"
                    placeholder="+92 301 7457786"
                    value={draftConfig.phonePrimary || ''}
                    onChange={(e) => handleMainPhoneChange(e.target.value)}
                  />
                  <span className="adm-help">Auto call link: tel:{draftConfig.phonePrimaryTel || ''}</span>
                </div>

                <div className="adm-field">
                  <label className="adm-label">4.3 Email Address</label>
                  <input
                    className="adm-input"
                    placeholder="info@rehmanglobaltradingllc.com"
                    value={draftConfig.email || ''}
                    onChange={(e) => updateConfigField('email', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">4.4 Section Top Badge (&quot;B2B &amp; Supplier Contact&quot;)</label>
                  <input
                    className="adm-input"
                    value={draftConfig.contact?.sectionTag || ''}
                    onChange={(e) => updateConfigField('contact.sectionTag', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">4.5 Left Card Eyebrow (&quot;Official Entity&quot;)</label>
                  <input
                    className="adm-input"
                    value={draftConfig.contact?.cardTitle || ''}
                    onChange={(e) => updateConfigField('contact.cardTitle', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">4.6 Entity Card Subtitle</label>
                  <input
                    className="adm-input"
                    placeholder="Amazon FBA Wholesale Business"
                    value={draftConfig.contact?.entitySubtitle || ''}
                    onChange={(e) => updateConfigField('contact.entitySubtitle', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">4.7 Core Scope Box Title</label>
                  <input
                    className="adm-input"
                    placeholder="Core Business Scope"
                    value={draftConfig.contact?.scopeTitle || ''}
                    onChange={(e) => updateConfigField('contact.scopeTitle', e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">4.8 Core Scope Box Subtitle</label>
                  <input
                    className="adm-input"
                    placeholder="Amazon FBA Wholesale & General Trading"
                    value={draftConfig.contact?.scopeSubtitle || ''}
                    onChange={(e) => updateConfigField('contact.scopeSubtitle', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">4.9 Contact Section Description</label>
                  <textarea
                    className="adm-textarea"
                    rows={3}
                    value={draftConfig.contact?.tagline || ''}
                    onChange={(e) => updateConfigField('contact.tagline', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">4.10 Inquiry Form Heading</label>
                  <input
                    className="adm-input"
                    value={draftConfig.contact?.formTitle || ''}
                    onChange={(e) => updateConfigField('contact.formTitle', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">4.11 Inquiry Form Subtitle</label>
                  <input
                    className="adm-input"
                    value={draftConfig.contact?.formSubtitle || ''}
                    onChange={(e) => updateConfigField('contact.formSubtitle', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">4.12 Form Submit Confirmation Message</label>
                  <textarea
                    className="adm-textarea"
                    rows={2}
                    value={draftConfig.contact?.formSuccess || ''}
                    onChange={(e) => updateConfigField('contact.formSuccess', e.target.value)}
                  />
                </div>
              </div>
            </form>
          )}

          {/* 05. Footer Section */}
          {activeTab === 'footer' && (
            <form onSubmit={handleSaveCurrentSite} className="adm-card">
              <div className="adm-card-header">
                <div>
                  <h2 className="adm-card-title">05. Website Footer</h2>
                  <p className="adm-card-subtitle">
                    Matches the Footer on Rehman Global Trading LLC: Logo, Description, Contact Person, Email, Phone, and Bottom Label.
                  </p>
                </div>
              </div>

              <div className="adm-form-grid">
                <div className="adm-field">
                  <label className="adm-label">5.1 Company Name</label>
                  <input
                    className="adm-input"
                    value={draftConfig.companyName || ''}
                    onChange={(e) => handleCompanyNameChange(e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">5.1b Contact Person</label>
                  <input
                    className="adm-input"
                    placeholder="Mr Ateeq Ul Rehman"
                    value={draftConfig.ownerFullName || draftConfig.ownerName || ''}
                    onChange={(e) => handleOwnerNameChange(e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">5.2 Footer Phone Number</label>
                  <input
                    className="adm-input"
                    placeholder="+92 301 7457786"
                    value={draftConfig.phonePrimary || ''}
                    onChange={(e) => handleMainPhoneChange(e.target.value)}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">5.3 Footer Email Address</label>
                  <input
                    className="adm-input"
                    placeholder="info@rehmanglobaltradingllc.com"
                    value={draftConfig.email || ''}
                    onChange={(e) => updateConfigField('email', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">5.4 Footer Brand Description</label>
                  <textarea
                    className="adm-textarea"
                    rows={3}
                    value={draftConfig.footer?.description || ''}
                    onChange={(e) => updateConfigField('footer.description', e.target.value)}
                  />
                </div>

                <div className="adm-field adm-field-full">
                  <label className="adm-label">5.5 Bottom Right Label</label>
                  <input
                    className="adm-input"
                    placeholder="Wholesale Trade, E-Commerce & General Trading"
                    value={draftConfig.footer?.operationsLabel || ''}
                    onChange={(e) => updateConfigField('footer.operationsLabel', e.target.value)}
                  />
                </div>
              </div>
            </form>
          )}

          {/* 06. Products Catalog */}
          {activeTab === 'products' && (
            <form onSubmit={handleSaveCurrentSite} className="adm-card">
              <div className="adm-card-header">
                <div>
                  <h2 className="adm-card-title">06. Products Catalog ({(draftConfig.products || []).length})</h2>
                  <p className="adm-card-subtitle">
                    Add, edit, or remove products. Products marked <strong>Featured</strong> appear on the homepage; all products appear on the Products page.
                  </p>
                </div>
              </div>

              {/* Add New Product Box */}
              <div className="adm-subblock" style={{ marginBottom: '20px' }}>
                <div className="adm-subblock-title">Add New Product</div>
                <div className="adm-form-grid">
                  <div className="adm-field">
                    <label className="adm-label">Product Name *</label>
                    <input
                      className="adm-input"
                      placeholder="e.g. Organic Cotton Towel Pack"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Category</label>
                    <input
                      className="adm-input"
                      placeholder="e.g. Consumer Goods, Personal Care"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">SKU / Reference (Optional)</label>
                    <input
                      className="adm-input adm-mono"
                      placeholder="e.g. RGT-105"
                      value={newProduct.sku}
                      onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                    />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Price (USD $)</label>
                    <input
                      className="adm-input adm-mono"
                      placeholder="e.g. 24.99"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Product Image URL or Upload (Any Format)</label>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      {newProduct.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={newProduct.image}
                          alt="Preview"
                          style={{ width: '36px', height: '36px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #e4e4e7', flexShrink: 0 }}
                        />
                      )}
                      <input
                        className="adm-input adm-mono"
                        style={{ flex: 1 }}
                        placeholder="https://... or upload any image"
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                      />
                      <label className="adm-btn adm-btn-secondary adm-btn-sm" style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}>
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*,.png,.jpg,.jpeg,.webp,.gif,.svg,.avif,.bmp,.ico"
                          onChange={(e) => handleProductImageUpload(e, null)}
                          style={{ display: 'none' }}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="adm-field adm-field-full">
                    <label className="adm-label">Short Description</label>
                    <textarea
                      className="adm-textarea"
                      rows={2}
                      placeholder="Brief wholesale or product specification..."
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px', flexWrap: 'wrap', gap: '10px' }}>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(newProduct.featured)}
                      onChange={(e) => setNewProduct({ ...newProduct, featured: e.target.checked })}
                    />
                    <span>Show as Featured on Homepage</span>
                  </label>
                  <button
                    type="button"
                    className="adm-btn adm-btn-primary"
                    onClick={handleAddProduct}
                  >
                    <span>+ Add Product</span>
                  </button>
                </div>
              </div>

              {/* Existing Products List */}
              {(draftConfig.products || []).length === 0 ? (
                <div style={{ padding: '24px', textAlign: 'center', color: '#71717a', border: '1px dashed #d4d4d8', borderRadius: '8px' }}>
                  No products yet. Add your first product above and click Save Changes.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {(draftConfig.products || []).map((prod, idx) => (
                    <div key={prod.id || idx} className="adm-subblock">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {prod.image && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={prod.image}
                              alt={prod.name || 'Product'}
                              style={{ width: '42px', height: '42px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #e4e4e7' }}
                            />
                          )}
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '14px' }}>{prod.name || `Product ${idx + 1}`}</div>
                            <div style={{ fontSize: '12px', color: '#71717a' }}>{prod.category || 'Uncategorized'}{prod.sku ? ` • ${prod.sku}` : ''}</div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <button
                            type="button"
                            disabled={saving}
                            className={`adm-btn adm-btn-sm ${prod.featured ? 'adm-btn-primary' : 'adm-btn-secondary'}`}
                            onClick={() => toggleProductFeatured(idx)}
                          >
                            <span>{prod.featured ? '★ Featured' : 'Set Featured'}</span>
                          </button>
                          <button
                            type="button"
                            disabled={saving}
                            className="adm-btn adm-btn-secondary adm-btn-sm"
                            style={{ color: '#b91c1c', borderColor: '#fecaca' }}
                            onClick={() => removeProductAt(idx)}
                          >
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>

                      <div className="adm-form-grid">
                        <div className="adm-field">
                          <label className="adm-label">Product Name</label>
                          <input
                            className="adm-input"
                            value={prod.name || ''}
                            onChange={(e) => updateProductField(idx, 'name', e.target.value)}
                          />
                        </div>
                        <div className="adm-field">
                          <label className="adm-label">Category</label>
                          <input
                            className="adm-input"
                            value={prod.category || ''}
                            onChange={(e) => updateProductField(idx, 'category', e.target.value)}
                          />
                        </div>
                        <div className="adm-field">
                          <label className="adm-label">SKU / Reference</label>
                          <input
                            className="adm-input adm-mono"
                            value={prod.sku || ''}
                            onChange={(e) => updateProductField(idx, 'sku', e.target.value)}
                          />
                        </div>
                        <div className="adm-field">
                          <label className="adm-label">Price (USD $)</label>
                          <input
                            className="adm-input adm-mono"
                            placeholder="24.99"
                            value={prod.price || ''}
                            onChange={(e) => updateProductField(idx, 'price', e.target.value)}
                          />
                        </div>
                        <div className="adm-field">
                          <label className="adm-label">Image URL or Upload (Any Format)</label>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <input
                              className="adm-input adm-mono"
                              style={{ flex: 1 }}
                              value={prod.image || ''}
                              onChange={(e) => updateProductField(idx, 'image', e.target.value)}
                            />
                            <label className="adm-btn adm-btn-secondary adm-btn-sm" style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}>
                              <span>Upload</span>
                              <input
                                type="file"
                                accept="image/*,.png,.jpg,.jpeg,.webp,.gif,.svg,.avif,.bmp,.ico"
                                onChange={(e) => handleProductImageUpload(e, idx)}
                                style={{ display: 'none' }}
                              />
                            </label>
                          </div>
                        </div>
                        <div className="adm-field adm-field-full">
                          <label className="adm-label">Description</label>
                          <textarea
                            className="adm-textarea"
                            rows={2}
                            value={prod.description || ''}
                            onChange={(e) => updateProductField(idx, 'description', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </form>
          )}

          {/* 07. Account & Password (Client & Super Admin) */}
          {activeTab === 'account' && (
            <form onSubmit={handleUpdateOwnPassword} className="adm-card">
              <div className="adm-card-header">
                <div>
                  <h2 className="adm-card-title">07. Account &amp; Password</h2>
                  <p className="adm-card-subtitle">
                    Update your own admin panel login password. Signed in as{' '}
                    <span className="adm-mono">{session.email}</span> (
                    {isSuperAdmin ? 'Super Admin' : 'Client Access'}).
                  </p>
                </div>
              </div>

              <div className="adm-form-grid">
                <div className="adm-field adm-field-full">
                  <label className="adm-label">Current Password *</label>
                  <input
                    type="password"
                    required
                    className="adm-input"
                    placeholder="Enter current password"
                    value={pwForm.current}
                    onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">New Password (min 6 characters) *</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    className="adm-input"
                    placeholder="Enter new password"
                    value={pwForm.next}
                    onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })}
                  />
                </div>

                <div className="adm-field">
                  <label className="adm-label">Confirm New Password *</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    className="adm-input"
                    placeholder="Re-enter new password"
                    value={pwForm.confirm}
                    onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" disabled={saving} className="adm-btn adm-btn-primary">
                  <span>{saving ? 'Updating...' : 'Update Password'}</span>
                </button>
              </div>
            </form>
          )}

          {/* 7. All Websites Directory (Super Admin Only) */}
          {activeTab === 'directory' && isSuperAdmin && (
            <div className="adm-card">
              <div className="adm-card-header">
                <div>
                  <h2 className="adm-card-title">Managed Websites Directory ({websites.length})</h2>
                  <p className="adm-card-subtitle">
                    Manage all storefronts, custom domains, and client owners from one database.
                  </p>
                </div>
              </div>

              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Company / Site</th>
                      <th>Slug</th>
                      <th>Custom Domain</th>
                      <th>Assigned Client</th>
                      <th>Updated</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {websites.map((site) => (
                      <tr key={site.slug}>
                        <td>
                          <div style={{ fontWeight: 600 }}>{site.name}</div>
                        </td>
                        <td className="adm-mono" style={{ fontSize: '12px', color: '#52525b' }}>
                          {site.slug}
                        </td>
                        <td className="adm-mono" style={{ fontSize: '12px' }}>
                          {site.domain || '—'}
                        </td>
                        <td className="adm-mono" style={{ fontSize: '12px', color: '#52525b' }}>
                          {site.clientEmail || 'Unassigned'}
                        </td>
                        <td style={{ fontSize: '12px', color: '#71717a', whiteSpace: 'nowrap' }}>
                          {site.updatedAt ? new Date(site.updatedAt).toLocaleDateString() : '—'}
                        </td>
                        <td>
                          <div className="adm-table-actions">
                            <button
                              type="button"
                              className="adm-btn adm-btn-secondary adm-btn-sm"
                              onClick={() => {
                                handleSelectWebsite(site.slug);
                                setActiveTab('identity');
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="adm-btn adm-btn-secondary adm-btn-sm"
                              onClick={() => {
                                setAccessSlug(site.slug);
                                setActiveTab('access');
                              }}
                            >
                              Access
                            </button>
                            {onExitAdmin && (
                              <button
                                type="button"
                                className="adm-btn adm-btn-secondary adm-btn-sm"
                                onClick={() => onExitAdmin(site.slug)}
                              >
                                Preview
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={websites.length <= 1 || saving}
                              className="adm-btn adm-btn-danger adm-btn-sm"
                              onClick={() => handleDeleteWebsite(site.slug)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 8. Client Access & Credentials (Super Admin Only) */}
          {activeTab === 'access' && isSuperAdmin && (
            <>
              <form onSubmit={handleSaveClientAccess} className="adm-card">
                <div className="adm-card-header">
                  <div>
                    <h2 className="adm-card-title">Assign Client Admin Access</h2>
                    <p className="adm-card-subtitle">
                      Create login credentials restricted exclusively to one website.
                    </p>
                  </div>
                </div>

                <div className="adm-form-grid">
                  <div className="adm-field adm-field-full">
                    <label className="adm-label">Target Website</label>
                    <select
                      className="adm-select"
                      value={accessSlug}
                      onChange={(e) => setAccessSlug(e.target.value)}
                    >
                      {websites.map((site) => (
                        <option key={site.slug} value={site.slug}>
                          {site.name} ({site.slug})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="adm-field">
                    <label className="adm-label">Client Login Email</label>
                    <input
                      type="email"
                      required
                      className="adm-input"
                      placeholder="owner@clientdomain.com"
                      value={accessEmail}
                      onChange={(e) => setAccessEmail(e.target.value)}
                    />
                  </div>

                  <div className="adm-field">
                    <label className="adm-label">Client Access Password</label>
                    <input
                      type="text"
                      required
                      className="adm-input adm-mono"
                      placeholder="Client@2026"
                      value={accessPassword}
                      onChange={(e) => setAccessPassword(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    disabled={saving}
                    className="adm-btn adm-btn-primary"
                  >
                    {saving ? 'Saving...' : 'Save Client Access'}
                  </button>
                  {accessSlug && (
                    <button
                      type="button"
                      className="adm-btn adm-btn-secondary"
                      onClick={() => {
                        const target = websites.find((w) => w.slug === accessSlug);
                        if (target) {
                          handleCopyAccess({
                            ...target,
                            clientEmail: accessEmail,
                            clientAccessCode: accessPassword,
                          });
                        }
                      }}
                    >
                      <span>
                        {copiedSlug === accessSlug ? 'Copied Access Details' : 'Copy Access Details'}
                      </span>
                    </button>
                  )}
                </div>
              </form>

              <div className="adm-card">
                <div className="adm-card-header">
                  <div>
                    <h2 className="adm-card-title">Issued Client Credentials</h2>
                    <p className="adm-card-subtitle">
                      Copy and send any website&apos;s login URL and credentials to its owner.
                    </p>
                  </div>
                </div>

                <div className="adm-table-wrap">
                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th>Website</th>
                        <th>Client Email</th>
                        <th>Passcode</th>
                        <th>Admin Link</th>
                        <th style={{ textAlign: 'right' }}>Share</th>
                      </tr>
                    </thead>
                    <tbody>
                      {websites.map((site) => {
                        const origin =
                          typeof window !== 'undefined' ? window.location.origin : '';
                        const adminLink = `${origin}/?site=${site.slug}#admin`;
                        return (
                          <tr key={site.slug}>
                            <td style={{ fontWeight: 500 }}>{site.name}</td>
                            <td className="adm-mono" style={{ fontSize: '12px' }}>
                              {site.clientEmail || '—'}
                            </td>
                            <td className="adm-mono" style={{ fontSize: '12px' }}>
                              {site.clientAccessCode || '—'}
                            </td>
                            <td className="adm-mono" style={{ fontSize: '11px', color: '#52525b' }}>
                              {adminLink}
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <button
                                type="button"
                                className="adm-btn adm-btn-secondary adm-btn-sm"
                                onClick={() => handleCopyAccess(site)}
                              >
                                {copiedSlug === site.slug ? (
                                  <span>Copied</span>
                                ) : (
                                  <span>Copy Access Details</span>
                                )}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <form onSubmit={handleUpdateSuperPassword} className="adm-card">
                <div className="adm-card-header">
                  <div>
                    <h2 className="adm-card-title">Super Admin Password</h2>
                    <p className="adm-card-subtitle">
                      Update the master password for {session.email}.
                    </p>
                  </div>
                </div>

                <div className="adm-form-grid-3">
                  <div className="adm-field">
                    <label className="adm-label">Current Password</label>
                    <input
                      type="password"
                      required
                      className="adm-input"
                      value={pwForm.current}
                      onChange={(e) => setPwForm((p) => ({ ...p, current: e.target.value }))}
                    />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">New Password</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      className="adm-input"
                      value={pwForm.next}
                      onChange={(e) => setPwForm((p) => ({ ...p, next: e.target.value }))}
                    />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      className="adm-input"
                      value={pwForm.confirm}
                      onChange={(e) => setPwForm((p) => ({ ...p, confirm: e.target.value }))}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '14px' }}>
                  <button type="submit" disabled={saving} className="adm-btn adm-btn-secondary">
                    Update Master Password
                  </button>
                </div>
              </form>
            </>
          )}

          {/* 9. Supabase Connection (Super Admin Only) */}
          {activeTab === 'database' && isSuperAdmin && (
            <>
              <form onSubmit={handleSaveAndTestSupabase} className="adm-card">
                <div className="adm-card-header">
                  <div>
                    <h2 className="adm-card-title">Supabase Backend Connection</h2>
                    <p className="adm-card-subtitle">
                      Connect one Supabase project to store and serve all 20+ websites.
                    </p>
                  </div>
                  <span className="adm-status-pill">
                    {sbConfig.configured ? `Source: ${sbConfig.source}` : 'Not Connected'}
                  </span>
                </div>

                <div className="adm-form-grid">
                  <div className="adm-field adm-field-full">
                    <label className="adm-label">Supabase Project URL</label>
                    <input
                      className="adm-input adm-mono"
                      placeholder="https://your-project-id.supabase.co"
                      value={sbUrl}
                      onChange={(e) => setSbUrl(e.target.value)}
                    />
                  </div>

                  <div className="adm-field adm-field-full">
                    <label className="adm-label">Supabase Anon Public Key</label>
                    <input
                      className="adm-input adm-mono"
                      placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                      value={sbKey}
                      onChange={(e) => setSbKey(e.target.value)}
                    />
                    <span className="adm-help">
                      Saved in browser storage or set via NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local for production builds.
                    </span>
                  </div>
                </div>

                {sbStatus && (
                  <div className="adm-notice" style={{ marginTop: '14px' }}>
                    <span>{sbStatus}</span>
                  </div>
                )}

                <div style={{ marginTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button type="submit" className="adm-btn adm-btn-primary">
                    Save & Test Connection
                  </button>
                  <button
                    type="button"
                    disabled={saving || !sbUrl || !sbKey}
                    className="adm-btn adm-btn-secondary"
                    onClick={handleSyncToSupabase}
                  >
                    Sync Local Sites to Supabase
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn-secondary"
                    onClick={handleClearSupabaseOverride}
                  >
                    Clear Saved Credentials
                  </button>
                </div>
              </form>

              <div className="adm-card">
                <div className="adm-card-header">
                  <div>
                    <h2 className="adm-card-title">Supabase SQL Schema</h2>
                    <p className="adm-card-subtitle">
                      Copy and run this SQL once in Supabase SQL Editor to create tables, RLS policies, and auth RPCs.
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="adm-btn adm-btn-secondary"
                      onClick={handleCopySql}
                    >
                      <span>{copiedSql ? 'Copied SQL' : 'Copy SQL'}</span>
                    </button>
                    <button
                      type="button"
                      className="adm-btn adm-btn-secondary"
                      onClick={() => setShowSql((s) => !s)}
                    >
                      {showSql ? 'Hide SQL' : 'Show SQL'}
                    </button>
                  </div>
                </div>

                {showSql && <pre className="adm-code-block">{schemaSql}</pre>}
              </div>
            </>
          )}
        </main>
      </div>

      {/* Add / Clone Website Modal */}
      {showNewModal && isSuperAdmin && (
        <div className="adm-modal-backdrop" onClick={() => setShowNewModal(false)}>
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-header">
              <h3 className="adm-modal-title">Add New Website</h3>
              <button
                type="button"
                className="adm-btn adm-btn-secondary adm-btn-sm"
                onClick={() => setShowNewModal(false)}
              >
                Close
              </button>
            </div>

            <form onSubmit={handleCreateWebsite} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="adm-field">
                <label className="adm-label">Company / Website Name *</label>
                <input
                  required
                  className="adm-input"
                  placeholder="Al Noor Trading LLC"
                  value={newSiteForm.companyName}
                  onChange={(e) =>
                    setNewSiteForm((f) => ({ ...f, companyName: e.target.value }))
                  }
                />
              </div>

              <div className="adm-form-grid">
                <div className="adm-field">
                  <label className="adm-label">Site Slug *</label>
                  <input
                    required
                    className="adm-input adm-mono"
                    placeholder="al-noor-trading"
                    value={newSiteForm.slug}
                    onChange={(e) => setNewSiteForm((f) => ({ ...f, slug: e.target.value }))}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Custom Domain</label>
                  <input
                    className="adm-input adm-mono"
                    placeholder="alnoortrading.com"
                    value={newSiteForm.domain}
                    onChange={(e) => setNewSiteForm((f) => ({ ...f, domain: e.target.value }))}
                  />
                </div>
              </div>

              <div className="adm-field">
                <label className="adm-label">Clone Initial Template From</label>
                <select
                  className="adm-select"
                  value={newSiteForm.cloneFromSlug}
                  onChange={(e) =>
                    setNewSiteForm((f) => ({ ...f, cloneFromSlug: e.target.value }))
                  }
                >
                  <option value="">Default Base Template</option>
                  {websites.map((w) => (
                    <option key={w.slug} value={w.slug}>
                      {w.name} ({w.slug})
                    </option>
                  ))}
                </select>
              </div>

              <div className="adm-form-grid">
                <div className="adm-field">
                  <label className="adm-label">Client Email (Optional)</label>
                  <input
                    type="email"
                    className="adm-input"
                    placeholder="client@domain.com"
                    value={newSiteForm.clientEmail}
                    onChange={(e) =>
                      setNewSiteForm((f) => ({ ...f, clientEmail: e.target.value }))
                    }
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Client Password (Optional)</label>
                  <input
                    type="text"
                    className="adm-input adm-mono"
                    placeholder="Client@2026"
                    value={newSiteForm.clientPassword}
                    onChange={(e) =>
                      setNewSiteForm((f) => ({ ...f, clientPassword: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => setShowNewModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="adm-btn adm-btn-primary">
                  {saving ? 'Creating...' : 'Create Website'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

