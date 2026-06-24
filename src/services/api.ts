import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const api = {
  // Get all projects
  getProjects: () => axios.get(`${API_URL}/projects`),
  
  // Get single project
  getProject: (id: number) => axios.get(`${API_URL}/projects/${id}`),
  
  // Add new project
  addProject: (project: any) => axios.post(`${API_URL}/projects`, project),
  
  // Delete project
  deleteProject: (id: number) => axios.delete(`${API_URL}/projects/${id}`),
  
  // Send contact message
  sendMessage: (data: any) => axios.post(`${API_URL}/contact`, data)
};