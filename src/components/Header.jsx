import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BSNavbar, Nav, Container, Button } from 'react-bootstrap';

function stringToColor(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = '#';
  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xff;
    color += ('00' + value.toString(16)).slice(-2);
  }
  return color;
}

function getInitials(name) {
  if (!name) return '';
  const namesArray = name.trim().split(' ');
  if (namesArray.length === 1) {
    return namesArray[0][0].toUpperCase();
  } else {
    return (namesArray[0][0] + namesArray[1][0]) || namesArray[0][0].toUpperCase();
  }
}

function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const name = localStorage.getItem('name');  
  const initials = getInitials(name);
  const profileColor = name ? stringToColor(name) : '#4a90e2';

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    navigate('/');
  };

  return (
    <BSNavbar bg='dark' variant='dark'>
      <Container>
        <BSNavbar.Brand as={Link} to="/">CRM</BSNavbar.Brand>
        <Nav className='ms-auto align-items-center'>

          {token ? (
            <>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: profileColor,
                  color: 'white',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  fontWeight: 'bold',
                  marginRight: '10px',
                  userSelect: 'none',
                  fontSize: '1.1rem',
                  textTransform: 'uppercase',
                }}
                title={name}
              >
                {initials}
              </div>
              <Button variant="outline-light" onClick={logout}>Logout</Button>
            </>
          ) : (
            <>
              <Nav.Link as={Link} to="/register">Register</Nav.Link>
            </>
          )}
        </Nav>
      </Container>
    </BSNavbar>
  );
}

export default Header;
