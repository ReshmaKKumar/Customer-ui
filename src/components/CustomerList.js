import React, { useState, useEffect } from 'react';
import { Table, Button, Spinner, Alert, Card } from 'react-bootstrap';
import CustomerService from '../services/CustomerService';

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch customers from backend
  const fetchCustomers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await CustomerService.getCustomers();
      console.log("Fetched customers:", response.data); // Debug log
      setCustomers(response.data);
    } catch (err) {
      // Log exact error details
      if (err.response) {
        console.error("Error fetching customers:", err.response.data);
      } else if (err.request) {
        console.error("No response received:", err.request);
      } else {
        console.error("Error setting up request:", err.message);
      }
      setError('Failed to fetch customers. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Delete customer
  const handleDelete = async (id) => {
    try {
      await CustomerService.deleteCustomer(id);
      setCustomers(customers.filter(c => c.id !== id)); // update UI immediately
    } catch (err) {
      setError('Failed to delete customer.');
      console.error('Error deleting customer:', err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <Card className="my-4">
      <Card.Body>
        <Card.Title>Customer List</Card.Title>
        {loading && (
          <div className="d-flex justify-content-center my-3">
            <Spinner animation="border" />
          </div>
        )}
        {error && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.length > 0 ? (
                customers.map(customer => (
                  <tr key={customer.id}>
                    <td>{customer.id}</td>
                    <td>{customer.name}</td>
                    <td>{customer.email}</td>
                    <td>{customer.phone}</td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(customer.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );
};

export default CustomerList;
