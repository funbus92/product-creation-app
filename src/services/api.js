import axios from 'axios';

const API_BASE_URL = 'https://api.oluwasetemi.dev';

/**
 * Create a new product
 * @param {Object} productData - Product data to create
 * @returns {Promise} API response
 */
export const createProduct = async (productData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/products`, productData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Failed to create product',
      status: error.response?.status,
    };
  }
};


