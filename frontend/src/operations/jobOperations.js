// ---------------------------------------------------------------------
// <copyright file="jobOperations.js" company="CargoFirst">
// Copyright (c) CargoFirst. All rights reserved.
// </copyright>
// ---------------------------------------------------------------------

import axios from 'axios';
import { API_BASE_URL, getAuthToken } from '../helper/config';

export const createJob = async (jobData) => {
  try {
    const token = getAuthToken();
    const response = await axios.post(`${API_BASE_URL}/jobs`, jobData, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data.job;
  } catch (error) {
    console.log('Create job error:', error);
    throw error;
  }
};

export const fetchJobs = async () => {
  try {
    const token = getAuthToken();
    const response = await axios.get(`${API_BASE_URL}/jobs`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.log('Fetch jobs error:', error);
    throw error;
  }
};

export const updateJob = async (jobId, jobData) => {
  try {
    const token = getAuthToken();
    const response = await axios.put(`${API_BASE_URL}/jobs/${jobId}`, jobData, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data.job;
  } catch (error) {
    console.log('Update job error:', error);
    throw error;
  }
};

export const deleteJob = async (jobId) => {
  try {
    const token = getAuthToken();
    await axios.delete(`${API_BASE_URL}/jobs/${jobId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return true;
  } catch (error) {
    console.log('Delete job error:', error);
    throw error;
  }
};



