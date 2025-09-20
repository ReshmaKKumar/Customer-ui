import axios from 'axios';

// Make sure the port matches your backend (8082)
const API_URL = 'http://localhost:8089/customers';

// Fetch all customers
const getCustomers = () => {
  return axios.get(API_URL);
};

// Create a new customer
const createCustomer = (customer) => {
  return axios.post(API_URL, customer);
};

// Delete a customer by ID
const deleteCustomer = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};

// Export service functions
const CustomerService = {
  getCustomers,
  createCustomer,
  deleteCustomer
};

export default CustomerService;
