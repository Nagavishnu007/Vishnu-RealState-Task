import React, { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { ImageIcon } from 'lucide-react';
import type { Property } from '../../types/property';
import Input from '../ui/Input';

type PropertyFormData = Omit<Property, 'id' | 'createdAt'>;

interface PropertyFormProps {
  /** When provided, the form is in "edit" mode — fields are pre-populated */
  initialData?: Property;
  onSubmit: (data: PropertyFormData) => void;
  onCancel: () => void;
}

const EMPTY_FORM: PropertyFormData = {
  title: '',
  description: '',
  price: 0,
  location: '',
  type: 'Sale',
  image: '',
  beds: 1,
  baths: 1,
  area: 0,
};

const PropertyForm: React.FC<PropertyFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const [form, setForm] = useState<PropertyFormData>(EMPTY_FORM);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [error, setError] = useState<string>('');

  // Populate form fields when editing an existing property
  useEffect(() => {
    if (initialData) {
      // Strip non-form fields and populate the form state
      const formData: PropertyFormData = {
        title: initialData.title,
        description: initialData.description,
        price: initialData.price,
        location: initialData.location,
        type: initialData.type,
        image: initialData.image,
        beds: initialData.beds,
        baths: initialData.baths,
        area: initialData.area,
      };
      setForm(formData);
      setImagePreview(formData.image);
    } else {
      setForm(EMPTY_FORM);
      setImagePreview('');
    }
  }, [initialData]);

  /** Generic text/select field updater */
  const set = <K extends keyof PropertyFormData>(key: K, value: PropertyFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  /**
   * Convert the uploaded image file to a base64 data URL.
   * This allows storing the image directly in localStorage alongside property data.
   * For real apps, you would upload to a CDN instead.
   */
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file is an image
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const result = readerEvent.target?.result as string;
      setForm((prev) => ({ ...prev, image: result }));
      setImagePreview(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    // --- Validation ---
    if (!form.title.trim()) { setError('Title is required.'); return; }
    if (!form.location.trim()) { setError('Location is required.'); return; }
    if (form.price <= 0) { setError('Price must be greater than 0.'); return; }
    if (form.area <= 0) { setError('Area must be greater than 0.'); return; }
    if (!form.image) { setError('Please upload a property image.'); return; }

    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Image Upload */}
      <div>
        <label className="label">Property Image</label>
        <label
          htmlFor="prop-image-upload"
          className="flex flex-col items-center justify-center w-full h-36 rounded-xl border-2 border-dashed border-slate-200 cursor-pointer bg-slate-50 hover:bg-slate-100 hover:border-brand-400 transition-all duration-200 overflow-hidden relative"
        >
          {imagePreview ? (
            <img
              src={imagePreview}
              alt="Preview"
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-slate-400">
              <ImageIcon className="w-8 h-8" />
              <span className="text-sm font-medium">Click to upload image</span>
              <span className="text-xs">PNG, JPG, WebP, AVIF</span>
            </div>
          )}
          <input
            id="prop-image-upload"
            type="file"
            accept="image/webp,image/avif,image/jpeg,image/png"
            className="sr-only"
            onChange={handleImageUpload}
          />
        </label>
        {imagePreview && (
          <button
            type="button"
            onClick={() => { setImagePreview(''); setForm((p) => ({ ...p, image: '' })); }}
            className="mt-1.5 text-xs text-rose-500 hover:text-rose-700 transition-colors"
          >
            Remove image
          </button>
        )}
      </div>

      {/* Title */}
      <Input
        id="prop-title"
        type="text"
        label="Property Title"
        placeholder="e.g. Modern Villa with Pool"
        value={form.title}
        onChange={(e) => set('title', e.target.value)}
      />

      {/* Type + Location */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="prop-type" className="label">Listing Type</label>
          <select
            id="prop-type"
            value={form.type}
            onChange={(e) => set('type', e.target.value as Property['type'])}
            className="input-base"
          >
            <option value="Sale">For Sale</option>
            <option value="Rent">For Rent</option>
          </select>
        </div>
        <Input
          id="prop-location"
          type="text"
          label="Location"
          placeholder="City, State"
          value={form.location}
          onChange={(e) => set('location', e.target.value)}
        />
      </div>

      {/* Price + Area */}
      <div className="grid grid-cols-2 gap-3">
        <Input
          id="prop-price"
          type="number"
          min={0}
          label={form.type === 'Rent' ? 'Monthly Rent ($)' : 'Sale Price ($)'}
          placeholder="0"
          value={form.price || ''}
          onChange={(e) => set('price', Number(e.target.value))}
        />
        <Input
          id="prop-area"
          type="number"
          min={0}
          label="Area (sq ft)"
          placeholder="0"
          value={form.area || ''}
          onChange={(e) => set('area', Number(e.target.value))}
        />
      </div>

      {/* Beds + Baths */}
      <div className="grid grid-cols-2 gap-3">
        <Input
          id="prop-beds"
          type="number"
          min={0}
          max={20}
          label="Bedrooms"
          value={form.beds}
          onChange={(e) => set('beds', Number(e.target.value))}
        />
        <Input
          id="prop-baths"
          type="number"
          min={0}
          max={20}
          step={0.5}
          label="Bathrooms"
          value={form.baths}
          onChange={(e) => set('baths', Number(e.target.value))}
        />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="prop-desc" className="label">Description</label>
        <textarea
          id="prop-desc"
          rows={3}
          placeholder="Describe the property…"
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          className="input-base h-auto resize-none py-2.5"
          style={{ height: 'auto' }}
        />
      </div>

      {/* Error */}
      {error && (
        <p role="alert" className="text-sm text-rose-600 bg-rose-50 border border-rose-100 rounded-xl px-3 py-2">
          {error}
        </p>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-1">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" id="prop-form-submit" className="btn-primary">
          {initialData ? 'Save Changes' : 'Add Property'}
        </button>
      </div>
    </form>
  );
};

export default PropertyForm;
