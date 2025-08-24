import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getCustomers, updateCustomer, addCustomer, deleteCustomer } from '../services/api';
import { Form, Card, Button } from 'react-bootstrap';

function CustomerForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', notes: '' })
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (id) {
      getCustomers(token).then(res => {
        const customer = res.data.find(c => c._id === id);
        if (customer) setForm(customer);
      });
    }
  }, [id])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await updateCustomer(id, form, token);
      } else {
        await addCustomer(form, token);
      }
      navigate('/dashboard');
    } catch (error) {
      alert('Something went wrong');
    }
  };

  return (
    <Card className="p-4 mx-auto" style={{ maxWidth: '500px' }}>
      <h3 className="mb-3 text-center">{id ? 'Edit Customer' : 'Add Customer'}</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-2">
          <Form.Label>Name</Form.Label>
          <Form.Control name="name" value={form.name} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Email</Form.Label>
          <Form.Control name="email" value={form.email} onChange={handleChange} required type="email" />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Phone</Form.Label>
          <Form.Control name="phone" value={form.phone} onChange={handleChange} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Company</Form.Label>
          <Form.Control name="company" value={form.company} onChange={handleChange} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Notes</Form.Label>
          <Form.Control as="textarea" name="notes" value={form.notes} onChange={handleChange} />
        </Form.Group>
        <Button variant="primary" type="submit" className="w-100">
          {id ? 'Update Customer' : 'Add Customer'}
        </Button>
      </Form>
    </Card>
  )
}

export default CustomerForm
