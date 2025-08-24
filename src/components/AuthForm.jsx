import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Alert, InputGroup } from 'react-bootstrap';
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa';
import { login as loginApi, register as registerApi } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { getRandomColor } from '../utils/randomColor';


function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [profileColor, setProfileColor] = useState(getRandomColor());

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        setProfileColor(getRandomColor());
    }, [isLogin]);

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setError('');
        setSuccess('');
        setForm({ name: '', email: '', password: '' });
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            if (isLogin) {
                const res = await loginApi({ email: form.email, password: form.password });
                const {token, name} =res.data
                login(token);
                localStorage.setItem('token', token);
                localStorage.setItem('name', name);
                navigate('/dashboard');
            } else {
                await registerApi(form);
                setSuccess('Registered successfully! Please log in.');
                setIsLogin(true);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        }
    };

    const renderProfileIcon = () => {
        const iconStyle = {
            backgroundColor: profileColor,
            color: 'white',
            width: 60,
            height: 60,
            borderRadius: '50%',
            fontSize: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
        };

        return (
            <div style={iconStyle}>
                {isLogin ? <FaUser /> : form.name ? form.name.charAt(0).toUpperCase() : <FaUser />}
            </div>
        );
    };

    return (
        <Card className='p-4 mx-auto mt-5 shadow-sm' style={{ maxWidth: '400px' }}>
            {renderProfileIcon()}

            <h3 className='text-center mb-3'>{isLogin ? 'Login' : 'Register'}</h3>

            {error && <Alert variant='danger'>{error}</Alert>}
            {success && <Alert variant='success'>{success}</Alert>}

            <Form onSubmit={handleSubmit}>
                {!isLogin && (
                    <Form.Group controlId='name' className='mb-2'>
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                            name='name'
                            type='text'
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>
                )}

                <Form.Group controlId='email' className='mb-2'>
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                        name='email'
                        type='email'
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group controlId='password' className='mb-3'>
                    <Form.Label>Password</Form.Label>
                    <InputGroup>
                        <Form.Control
                            name='password'
                            type={showPassword ? 'text' : 'password'}
                            value={form.password}
                            onChange={handleChange}
                            required
                        />
                        <Button
                            variant='outline-secondary'
                            onClick={() => setShowPassword(!showPassword)}
                            tabIndex={-1}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </Button>
                    </InputGroup>
                </Form.Group>

                <Button variant='primary' type='submit' className='w-100 mb-2'>
                    {isLogin ? 'Login' : 'Register'}
                </Button>

                <Button variant='link' className='w-100' onClick={toggleMode}>
                    {isLogin ? 'Create new account' : 'Already have an account? Login'}
                </Button>
            </Form>
        </Card>
    );
}

export default AuthForm;
