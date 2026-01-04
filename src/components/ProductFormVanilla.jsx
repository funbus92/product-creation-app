import React, { useState } from 'react';
import { createProduct } from '../services/api';
import {
  validateName,
  validateDescription,
  validatePrice,
  validateCategory,
  validateInventory,
  validateImageUrl,
} from '../utils/validation';

const ProductFormVanilla = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    inventory: '',
    imageUrl: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }

    // Real-time validation
    validateField(name, value);
  };

  // Handle blur event for validation
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
    validateField(name, formData[name]);
  };

  // Validate individual field
  const validateField = (name, value) => {
    let validation = { isValid: true, error: '' };

    switch (name) {
      case 'name':
        validation = validateName(value);
        break;
      case 'description':
        validation = validateDescription(value);
        break;
      case 'price':
        validation = validatePrice(value);
        break;
      case 'category':
        validation = validateCategory(value);
        break;
      case 'inventory':
        validation = validateInventory(value);
        break;
      case 'imageUrl':
        validation = validateImageUrl(value);
        break;
      default:
        break;
    }

    if (!validation.isValid) {
      setErrors((prev) => ({
        ...prev,
        [name]: validation.error,
      }));
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      validateField(key, formData[key]);
      const validation = getValidationForField(key, formData[key]);
      if (!validation.isValid) {
        newErrors[key] = validation.error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    // Prepare data for API
    const productData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: parseFloat(formData.price),
      category: formData.category.trim(),
      ...(formData.inventory && { inventory: parseInt(formData.inventory) }),
      ...(formData.imageUrl && { imageUrl: formData.imageUrl.trim() }),
    };

    const result = await createProduct(productData);

    setIsSubmitting(false);

    if (result.success) {
      setSubmitStatus({ type: 'success', message: 'Product created successfully!' });
      // Reset form
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
        inventory: '',
        imageUrl: '',
      });
      setTouched({});
      setErrors({});
    } else {
      setSubmitStatus({
        type: 'error',
        message: result.error || 'Failed to create product. Please try again.',
      });
    }
  };

  // Helper to get validation for a field
  const getValidationForField = (name, value) => {
    switch (name) {
      case 'name':
        return validateName(value);
      case 'description':
        return validateDescription(value);
      case 'price':
        return validatePrice(value);
      case 'category':
        return validateCategory(value);
      case 'inventory':
        return validateInventory(value);
      case 'imageUrl':
        return validateImageUrl(value);
      default:
        return { isValid: true, error: '' };
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Product Form (No Form Library)</h2>

      {submitStatus && (
        <div className={`alert alert-${submitStatus.type}`}>
          {submitStatus.type === 'success' ? '✓' : '✗'} {submitStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Product Name */}
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Product Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${errors.name && touched.name ? 'error' : ''}`}
            placeholder="Enter product name"
            required
          />
          {errors.name && touched.name && (
            <div className="error-message">✗ {errors.name}</div>
          )}
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description <span className="required">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-textarea ${errors.description && touched.description ? 'error' : ''}`}
            placeholder="Enter product description (min 10 characters)"
            required
          />
          {errors.description && touched.description && (
            <div className="error-message">✗ {errors.description}</div>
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
            name="price"
            value={formData.price}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${errors.price && touched.price ? 'error' : ''}`}
            placeholder="0.00"
            step="0.01"
            min="0.01"
            required
          />
          {errors.price && touched.price && (
            <div className="error-message">✗ {errors.price}</div>
          )}
        </div>

        {/* Category */}
        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category <span className="required">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-select ${errors.category && touched.category ? 'error' : ''}`}
            required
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
          {errors.category && touched.category && (
            <div className="error-message">✗ {errors.category}</div>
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
            name="inventory"
            value={formData.inventory}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${errors.inventory && touched.inventory ? 'error' : ''}`}
            placeholder="0"
            min="0"
          />
          {errors.inventory && touched.inventory && (
            <div className="error-message">✗ {errors.inventory}</div>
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
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${errors.imageUrl && touched.imageUrl ? 'error' : ''}`}
            placeholder="https://example.com/image.jpg"
          />
          {errors.imageUrl && touched.imageUrl && (
            <div className="error-message">✗ {errors.imageUrl}</div>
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

export default ProductFormVanilla;


