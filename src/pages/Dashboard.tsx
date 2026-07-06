import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Search, LogOut, Home,
  SlidersHorizontal, X, TrendingUp, Users, MapPin, LayoutGrid, Trash2
} from 'lucide-react';
import Logo from '../components/ui/Logo';
import Input from '../components/ui/Input';
import StatsCard from '../components/ui/StatsCard';
import type { Property, PropertyFilter } from '../types/property';
import { useProperties } from '../hooks/useProperties';
import PropertyCard from '../components/property/PropertyCard';
import PropertyForm from '../components/property/PropertyForm';
import Dialog from '../components/ui/Dialog';

interface SessionUser {
  name: string;
  email: string;
}

type ModalMode = 'add' | 'edit' | 'delete' | null;

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { properties, loading, addProperty, updateProperty, deleteProperty } = useProperties();

  // --- Session state ---
  const [user, setUser] = useState<SessionUser | null>(null);

  // --- Modal state ---
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // --- Filter state ---
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [filter, setFilter] = useState<PropertyFilter>({
    search: '',
    type: 'All',
    minPrice: 0,
    maxPrice: 0,
    beds: 'Any',
  });

  // Load the logged-in user session from localStorage on mount
  useEffect(() => {
    const raw = localStorage.getItem('realestate_session');
    if (!raw) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(raw) as SessionUser);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('realestate_session');
    navigate('/login');
  };

  // --- Modal helpers ---
  const openAdd = () => { setSelectedProperty(null); setModalMode('add'); };
  const openEdit = (p: Property) => { setSelectedProperty(p); setModalMode('edit'); };
  const openDelete = (id: string) => {
    setSelectedProperty(properties.find((p) => p.id === id) ?? null);
    setModalMode('delete');
  };
  const closeModal = () => { setModalMode(null); setSelectedProperty(null); };

  const handleFormSubmit = (data: Omit<Property, 'id' | 'createdAt'>) => {
    if (modalMode === 'add') {
      addProperty(data);
    } else if (modalMode === 'edit' && selectedProperty) {
      updateProperty(selectedProperty.id, data);
    }
    closeModal();
  };

  const handleConfirmDelete = () => {
    if (selectedProperty) deleteProperty(selectedProperty.id);
    closeModal();
  };

  /** Apply all active filters to the properties array */
  const filteredProperties = properties.filter((p) => {
    const searchLower = filter.search.toLowerCase();
    if (
      searchLower &&
      !p.title.toLowerCase().includes(searchLower) &&
      !p.location.toLowerCase().includes(searchLower)
    ) return false;

    if (filter.type !== 'All' && p.type !== filter.type) return false;

    if (filter.minPrice > 0 && p.price < filter.minPrice) return false;
    if (filter.maxPrice > 0 && p.price > filter.maxPrice) return false;

    if (filter.beds !== 'Any' && p.beds < filter.beds) return false;

    return true;
  });

  // --- Stats for header summary cards ---
  const stats = {
    total: properties.length,
    forSale: properties.filter((p) => p.type === 'Sale').length,
    forRent: properties.filter((p) => p.type === 'Rent').length,
    avgPrice: properties.length
      ? Math.round(properties.reduce((acc, p) => acc + p.price, 0) / properties.length)
      : 0,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-3 border-brand-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-500 text-sm font-medium">Loading your properties…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* TOP NAV BAR */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Logo size="sm" />

          {/* Right side: user greeting + logout */}
          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-slate-700">{user.name}</span>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-rose-600 hover:border-rose-200 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* --- Page heading --- */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Property Dashboard
            </h2>
            <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-brand-500" />
              Manage your real estate portfolio
            </p>
          </div>
          <button
            id="add-property-btn"
            onClick={openAdd}
            className="btn-primary self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Add Property
          </button>
        </div>

        {/* --- Summary Stats Row --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard label="Total Listings" value={stats.total} icon={Home} color="bg-slate-100 text-slate-600" />
          <StatsCard label="For Sale" value={stats.forSale} icon={TrendingUp} color="bg-emerald-100 text-emerald-600" />
          <StatsCard label="For Rent" value={stats.forRent} icon={Users} color="bg-blue-100 text-blue-600" />
          <StatsCard label="Avg. Price" value={`$${stats.avgPrice.toLocaleString()}`} icon={LayoutGrid} color="bg-amber-100 text-amber-600" />
        </div>

        {/* --- Search + Filter Bar --- */}
        <div className="card p-4 space-y-3">
          <div className="flex gap-3">
            {/* Search input */}
            <div className="flex-1">
              <Input
                id="search-properties"
                type="text"
                placeholder="Search by title or location…"
                value={filter.search}
                onChange={(e) => setFilter((f) => ({ ...f, search: e.target.value }))}
                icon={Search}
              />
            </div>

            {/* Toggle filters button */}
            <button
              onClick={() => setShowFilters((v) => !v)}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${showFilters
                ? 'border-brand-400 bg-brand-50 text-brand-700'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>

          {/* Collapsible filter options */}
          {showFilters && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 animate-slide-down">
              {/* Type filter */}
              <div>
                <label className="label text-xs">Type</label>
                <select
                  value={filter.type}
                  onChange={(e) => setFilter((f) => ({ ...f, type: e.target.value as PropertyFilter['type'] }))}
                  className="input-base text-xs"
                >
                  <option value="All">All Types</option>
                  <option value="Sale">For Sale</option>
                  <option value="Rent">For Rent</option>
                </select>
              </div>

              {/* Min price */}
              <div>
                <label className="label text-xs">Min Price ($)</label>
                <input
                  type="number"
                  min={0}
                  value={filter.minPrice || ''}
                  placeholder="0"
                  onChange={(e) => setFilter((f) => ({ ...f, minPrice: Number(e.target.value) }))}
                  className="input-base text-xs"
                />
              </div>

              {/* Max price */}
              <div>
                <label className="label text-xs">Max Price ($)</label>
                <input
                  type="number"
                  min={0}
                  value={filter.maxPrice || ''}
                  placeholder="Any"
                  onChange={(e) => setFilter((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
                  className="input-base text-xs"
                />
              </div>

              {/* Min beds */}
              <div>
                <label className="label text-xs">Min Bedrooms</label>
                <select
                  value={filter.beds}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFilter((f) => ({ ...f, beds: val === 'Any' ? 'Any' : Number(val) }));
                  }}
                  className="input-base text-xs"
                >
                  <option value="Any">Any</option>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>{n}+</option>
                  ))}
                </select>
              </div>

              {/* Clear filters */}
              <button
                onClick={() => setFilter({ search: '', type: 'All', minPrice: 0, maxPrice: 0, beds: 'Any' })}
                className="col-span-2 sm:col-span-4 flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-rose-600 transition-colors py-1"
              >
                <X className="w-3.5 h-3.5" />
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* --- Property Grid --- */}
        <div>
          {/* Results count */}
          <p className="text-sm text-slate-500 mb-4">
            Showing <span className="font-semibold text-slate-900">{filteredProperties.length}</span> of{' '}
            <span className="font-semibold text-slate-900">{properties.length}</span> properties
          </p>

          {filteredProperties.length === 0 ? (
            /* Empty state */
            <div className="card flex flex-col items-center justify-center py-20 text-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center">
                <Home className="w-8 h-8 text-slate-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-700">No properties found</p>
                <p className="text-sm text-slate-400 mt-1">
                  {filter.search || filter.type !== 'All'
                    ? 'Try adjusting your filters'
                    : 'Click "Add Property" to get started'}
                </p>
              </div>
              {(filter.search || filter.type !== 'All') && (
                <button
                  onClick={() => setFilter({ search: '', type: 'All', minPrice: 0, maxPrice: 0, beds: 'Any' })}
                  className="btn-secondary text-xs"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            /* Property cards grid — responsive: 1 col → 2 col → 3 col */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onEdit={openEdit}
                  onDelete={openDelete}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ADD PROPERTY MODAL */}
      <Dialog
        isOpen={modalMode === 'add'}
        onClose={closeModal}
        title="Add New Property"
        description="Fill in the details to list a new property."
      >
        <PropertyForm onSubmit={handleFormSubmit} onCancel={closeModal} />
      </Dialog>

      {/* EDIT PROPERTY MODAL */}
      <Dialog
        isOpen={modalMode === 'edit'}
        onClose={closeModal}
        title="Edit Property"
        description="Update the details of this property listing."
      >
        {selectedProperty && (
          <PropertyForm
            initialData={selectedProperty}
            onSubmit={handleFormSubmit}
            onCancel={closeModal}
          />
        )}
      </Dialog>

      {/* DELETE CONFIRMATION MODAL */}
      <Dialog
        isOpen={modalMode === 'delete'}
        onClose={closeModal}
        title="Delete Property"
        description="This action cannot be undone."
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to delete{' '}
            <span className="font-semibold text-slate-900">"{selectedProperty?.title}"</span>?
            It will be permanently removed from your listings.
          </p>
          <div className="flex justify-end gap-3">
            <button onClick={closeModal} className="btn-secondary">Cancel</button>
            <button
              id="confirm-delete-btn"
              onClick={handleConfirmDelete}
              className="btn-danger"
            >
              <Trash2 className="w-4 h-4" />
              Delete Property
            </button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Dashboard;
