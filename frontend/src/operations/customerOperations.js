// ---------------------------------------------------------------------
// <copyright file="customerOperations.js" company="CargoFirst">
// Copyright (c) CargoFirst. All rights reserved.
// </copyright>
// ---------------------------------------------------------------------

import axios from 'axios';
import { API_BASE_URL, getAuthToken } from '../helper/config';


export const fetchCustomerAnalysis = async () => {
  try {
    const token = getAuthToken();
    const response = await axios.get(`${API_BASE_URL}/customers/analysis`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.log('Fetch customer analysis error:', error);
    throw error;
  }
};

export const fetchTopCompanies = async () => {
  try {
    const token = getAuthToken();
    const response = await axios.get(`${API_BASE_URL}/customers/top-companies`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.log('Fetch top companies error:', error);
    throw error;
  }
};

export const fetchApplicationTrends = async () => {
  try {
    const token = getAuthToken();
    const response = await axios.get(`${API_BASE_URL}/customers/application-trends`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.log('Fetch application trends error:', error);
    throw error;
  }
};






