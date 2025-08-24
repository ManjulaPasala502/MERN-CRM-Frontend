import React, { useEffect, useState } from 'react'
import { getCustomers, deleteCustomer} from '../services/api';
import {Table,Button,Spinner} from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  const loadCustomers = async () => {
    try {
      const res = await getCustomers(token);
      setCustomers(res.data)
    } catch {
      alert("failed to fetch the customers")
    } finally {
      setLoading(false)
    }
  }
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this Customer?')) return;
    await deleteCustomer(id, token);
    loadCustomers();
  }
  useEffect(() => {
    loadCustomers();
  }, []);
  if (loading) return <Spinner animation='border' />
  return (
    <div>
      <h2>Your Customers</h2>
      <Link to='/customer-form'>
        <Button variant='primary' className='mb-3'>Add Customer</Button>
      </Link>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone No</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c=>(
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>
                <Link to={`/customer-form/${c._id}`} className='btn btn-sm btn-info me-2'>Edit</Link>
                <Button variant='danger' size='sm' onClick={()=>handleDelete(c._id)}>Delete</Button>
              </td>
            </tr>        
            ))}
        </tbody>
      </Table>
    </div>
  )
}

export default Dashboard
