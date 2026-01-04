/**
 * Validation utilities for product form
 */

/**
 * Validate product name
 * @param {string} name - Product name
 * @returns {Object} { isValid: boolean, error: string }
 */
export const validateName = (name) => {
  if (!name || name.trim() === '') {
    return { isValid: false, error: 'Product name is required' };
  }
  if (name.trim().length < 2) {
    return { isValid: false, error: 'Product name must be at least 2 characters' };
  }
  if (name.trim().length > 100) {
    return { isValid: false, error: 'Product name must not exceed 100 characters' };
  }
  return { isValid: true, error: '' };
};

/**
 * Validate product description
 * @param {string} description - Product description
 * @returns {Object} { isValid: boolean, error: string }
 */
export const validateDescription = (description) => {
  if (!description || description.trim() === '') {
    return { isValid: false, error: 'Product description is required' };
  }
  if (description.trim().length < 10) {
    return { isValid: false, error: 'Description must be at least 10 characters' };
  }
  if (description.trim().length > 1000) {
    return { isValid: false, error: 'Description must not exceed 1000 characters' };
  }
  return { isValid: true, error: '' };
};

/**
 * Validate product price
 * @param {string|number} price - Product price
 * @returns {Object} { isValid: boolean, error: string }
 */
export const validatePrice = (price) => {
  if (!price || price === '') {
    return { isValid: false, error: 'Price is required' };
  }
  const numPrice = parseFloat(price);
  if (isNaN(numPrice)) {
    return { isValid: false, error: 'Price must be a valid number' };
  }
  if (numPrice <= 0) {
    return { isValid: false, error: 'Price must be greater than 0' };
  }
  if (numPrice > 1000000) {
    return { isValid: false, error: 'Price must not exceed 1,000,000' };
  }
  return { isValid: true, error: '' };
};

/**
 * Validate product category
 * @param {string} category - Product category
 * @returns {Object} { isValid: boolean, error: string }
 */
export const validateCategory = (category) => {
  if (!category || category.trim() === '') {
    return { isValid: false, error: 'Category is required' };
  }
  return { isValid: true, error: '' };
};

/**
 * Validate inventory/stock
 * @param {string|number} inventory - Product inventory
 * @returns {Object} { isValid: boolean, error: string }
 */
export const validateInventory = (inventory) => {
  if (inventory === '' || inventory === null || inventory === undefined) {
    return { isValid: true, error: '' }; // Optional field
  }
  const numInventory = parseInt(inventory);
  if (isNaN(numInventory)) {
    return { isValid: false, error: 'Inventory must be a valid number' };
  }
  if (numInventory < 0) {
    return { isValid: false, error: 'Inventory cannot be negative' };
  }
  return { isValid: true, error: '' };
};

/**
 * Validate image URL
 * @param {string} imageUrl - Product image URL
 * @returns {Object} { isValid: boolean, error: string }
 */
export const validateImageUrl = (imageUrl) => {
  if (!imageUrl || imageUrl.trim() === '') {
    return { isValid: true, error: '' }; // Optional field
  }
  try {
    new URL(imageUrl);
    return { isValid: true, error: '' };
  } catch {
    return { isValid: false, error: 'Please enter a valid URL' };
  }
};

/**
 * Validate entire product form
 * @param {Object} formData - Form data object
 * @returns {Object} { isValid: boolean, errors: Object }
 */
export const validateProductForm = (formData) => {
  const errors = {};
  
  const nameValidation = validateName(formData.name);
  if (!nameValidation.isValid) errors.name = nameValidation.error;
  
  const descriptionValidation = validateDescription(formData.description);
  if (!descriptionValidation.isValid) errors.description = descriptionValidation.error;
  
  const priceValidation = validatePrice(formData.price);
  if (!priceValidation.isValid) errors.price = priceValidation.error;
  
  const categoryValidation = validateCategory(formData.category);
  if (!categoryValidation.isValid) errors.category = categoryValidation.error;
  
  const inventoryValidation = validateInventory(formData.inventory);
  if (!inventoryValidation.isValid) errors.inventory = inventoryValidation.error;
  
  const imageUrlValidation = validateImageUrl(formData.imageUrl);
  if (!imageUrlValidation.isValid) errors.imageUrl = imageUrlValidation.error;
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};


