import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../api/apiService';

function LoginPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    contactNo: '',
    medicalInfo: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Email and password are required');
      return;
    }

    if (!isLogin && !formData.name) {
      setError('Name is required for registration');
      return;
    }

    try {
      if (isLogin) {
        const response = await login({
          email: formData.email,
          password: formData.password
        });
        
        if (response.data.success) {
          localStorage.setItem('user', JSON.stringify(response.data.user));
          navigate('/dashboard');
        } else {
          setError(response.data.message);
        }
      } else {
        const response = await register(formData);
        
        if (response.data.success) {
          setSuccess('Registration successful! Please login.');
          setIsLogin(true);
          setFormData({
            email: '',
            password: '',
            name: '',
            contactNo: '',
            medicalInfo: ''
          });
        } else {
          setError(response.data.message);
        }
      }
    } catch (err) {
      setError('Network error: Unable to connect to server');
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body p-5">
              <h2 className="text-center mb-4">
                {isLogin ? 'Login' : 'Register'}
              </h2>
              
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              
              {success && (
                <div className="alert alert-success" role="alert">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {!isLogin && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required={!isLogin}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Contact Number</label>
                      <input
                        type="text"
                        className="form-control"
                        name="contactNo"
                        value={formData.contactNo}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Medical Info (Optional)</label>
                      <textarea
                        className="form-control"
                        name="medicalInfo"
                        value={formData.medicalInfo}
                        onChange={handleChange}
                        rows="2"
                      />
                    </div>
                  </>
                )}
                
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100 mb-3">
                  {isLogin ? 'Login' : 'Register'}
                </button>
              </form>

              <div className="text-center">
                <button
                  className="btn btn-link"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError('');
                    setSuccess('');
                  }}
                >
                  {isLogin
                    ? "Don't have an account? Register"
                    : 'Already have an account? Login'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
