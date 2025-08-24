import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Button, Card } from 'react-bootstrap';

function Home() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  React.useEffect(() => {
    if (token) {
      navigate('/dashboard'); 
    }
  }, [token, navigate]);

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
      <Card className="p-4" style={{ maxWidth: '500px', width: '100%', textAlign: 'center' }}>
        <h1>Welcome to MERN CRM</h1>
        <p>Manage your customers efficiently with our CRM solution.</p>

        {!token && (
          <div>
            <Button as={Link} to="/login" variant="primary" className="m-2">
              Login
            </Button>
            <Button as={Link} to="/register" variant="outline-primary" className="m-2">
              Register
            </Button>
          </div>
        )}

        {token && (
          <Button variant="success" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </Button>
        )}
      </Card>
    </Container>
  );
}

export default Home;
