import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { createProduct } from '../services/api';

// Validation schema using Yup
const productSchema = yup.object({
  name: yup
    .string()
    .required('Product name is required')
    .min(2, 'Product name must be at least 2 characters')
    .max(100, 'Product name must not exceed 100 characters')
    .trim(),
  description: yup
    .string()
    .required('Product description is required')
    .min(10, 'Description must be at least 10 characters')
    .max(1000, 'Description must not exceed 1000 characters')
    .trim(),
  price: yup
    .number()
    .typeError('Price must be a valid number')
    .required('Price is required')
    .positive('Price must be greater than 0')
    .max(1000000, 'Price must not exceed 1,000,000'),
  category: yup
    .string()
    .required('Category is required')
    .oneOf(
      ['electronics', 'clothing', 'food', 'books', 'home', 'sports', 'toys', 'other'],
      'Please select a valid category'
    ),
  inventory: yup
    .number()
    .typeError('Inventory must be a valid number')
    .min(0, 'Inventory cannot be negative')
    .nullable()
    .transform((value, originalValue) => (originalValue === '' ? null : value)),
  imageUrl: yup
    .string()
    .url('Please enter a valid URL')
    .nullable()
    .transform((value, originalValue) => (originalValue === '' ? null : value)),
});

const ProductFormWithLibrary = () => {
  const [submitStatus, setSubmitStatus] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(productSchema),
    mode: 'onBlur', // Validate on blur for better UX
  });

  const onSubmit = async (data) => {
    setSubmitStatus(null);

    // Prepare data for API (remove null/empty values)
    const productData = {
      name: data.name.trim(),
      description: data.description.trim(),
      price: data.price,
      category: data.category,
      ...(data.inventory !== null && data.inventory !== undefined && { inventory: data.inventory }),
      ...(data.imageUrl && { imageUrl: data.imageUrl.trim() }),
    };

    const result = await createProduct(productData);

    if (result.success) {
      setSubmitStatus({ type: 'success', message: 'Product created successfully!' });
      reset(); // Reset form after successful submission
    } else {
      setSubmitStatus({
        type: 'error',
        message: result.error || 'Failed to create product. Please try again.',
      });
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Product Form (React Hook Form + Yup)</h2>

      {submitStatus && (
        <div className={`alert alert-${submitStatus.type}`}>
          {submitStatus.type === 'success' ? '✓' : '✗'} {submitStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Product Name */}
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Product Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="name"
            {...register('name')}
            className={`form-input ${errors.name ? 'error' : ''}`}
            placeholder="Enter product name"
          />
          {errors.name && (
            <div className="error-message">✗ {errors.name.message}</div>
          )}
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description <span className="required">*</span>
          </label>
          <textarea
            id="description"
            {...register('description')}
            className={`form-textarea ${errors.description ? 'error' : ''}`}
            placeholder="Enter product description (min 10 characters)"
          />
          {errors.description && (
            <div className="error-message">✗ {errors.description.message}</div>
          )}
        </div>

        {/* Price */}
        <div className="form-group">
          <label htmlFor="price" className="form-label">
            Price <span className="required">*</span>
          </label>
          <input
            type="number"
            id="price"
            {...register('price')}
            className={`form-input ${errors.price ? 'error' : ''}`}
            placeholder="0.00"
            step="0.01"
            min="0.01"
          />
          {errors.price && (
            <div className="error-message">✗ {errors.price.message}</div>
          )}
        </div>

        {/* Category */}
        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category <span className="required">*</span>
          </label>
          <select
            id="category"
            {...register('category')}
            className={`form-select ${errors.category ? 'error' : ''}`}
          >
            <option value="">Select a category</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="food">Food & Beverages</option>
            <option value="books">Books</option>
            <option value="home">Home & Garden</option>
            <option value="sports">Sports & Outdoors</option>
            <option value="toys">Toys & Games</option>
            <option value="other">Other</option>
          </select>
          {errors.category && (
            <div className="error-message">✗ {errors.category.message}</div>
          )}
        </div>

        {/* Inventory */}
        <div className="form-group">
          <label htmlFor="inventory" className="form-label">
            Inventory (Stock Quantity)
          </label>
          <input
            type="number"
            id="inventory"
            {...register('inventory')}
            className={`form-input ${errors.inventory ? 'error' : ''}`}
            placeholder="0"
            min="0"
          />
          {errors.inventory && (
            <div className="error-message">✗ {errors.inventory.message}</div>
          )}
        </div>

        {/* Image URL */}
        <div className="form-group">
          <label htmlFor="imageUrl" className="form-label">
            Image URL
          </label>
          <input
            type="url"
            id="imageUrl"
            {...register('imageUrl')}
            className={`form-input ${errors.imageUrl ? 'error' : ''}`}
            placeholder="https://example.com/image.jpg"
          />
          {errors.imageUrl && (
            <div className="error-message">✗ {errors.imageUrl.message}</div>
          )}
        </div>

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="loading"></span>
              Creating Product...
            </>
          ) : (
            'Create Product'
          )}
        </button>
      </form>
    </div>
  );
};

export default ProductFormWithLibrary;


