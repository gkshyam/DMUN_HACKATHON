import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';

const DARK_BLUE = '#002147';
const ABBOT_BLUE = '#44b8f3';
const PAGE_BACKGROUND = '#E7F1FA';

const LoginContainer = styled.div`
  min-height: 100vh;
  background: ${PAGE_BACKGROUND};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const LoginCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 3rem;
  max-width: 450px;
  width: 100%;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const Title = styled.h1`
  font-family: var(--andover-font-serif);
  font-size: 2.5rem;
  color: ${DARK_BLUE};
  margin: 0 0 0.5rem 0;
  text-align: center;
`;

const Subtitle = styled.p`
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  color: ${DARK_BLUE};
  opacity: 0.7;
  text-align: center;
  margin: 0 0 2rem 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-family: var(--andover-font-sans);
  font-size: 0.95rem;
  color: ${DARK_BLUE};
  font-weight: 500;
`;

const Input = styled.input`
  padding: 0.75rem 1rem;
  border: 2px solid rgba(0, 33, 71, 0.2);
  border-radius: 8px;
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  color: ${DARK_BLUE};
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${ABBOT_BLUE};
  }
`;

const ErrorMessage = styled.div`
  color: #d32f2f;
  font-family: var(--andover-font-sans);
  font-size: 0.9rem;
  padding: 0.75rem;
  background: #ffebee;
  border-radius: 8px;
  border-left: 4px solid #d32f2f;
`;

const Button = styled.button`
  padding: 0.875rem 2rem;
  background: ${DARK_BLUE};
  color: white;
  border: none;
  border-radius: 8px;
  font-family: var(--andover-font-serif);
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: ${ABBOT_BLUE};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ExecutivesLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email.endsWith('@dmun.org')) {
      setError('Only @dmun.org email addresses are allowed');
      setLoading(false);
      return;
    }

    const result = login(email, password);
    
    if (result.success) {
      navigate('/executives/dashboard');
    } else {
      setError(result.error || 'Invalid credentials');
    }
    
    setLoading(false);
  };

  return (
    <LoginContainer>
      <LoginCard>
        <Title>DMUN Executives</Title>
        <Subtitle>Login to access the executive portal</Subtitle>
        <Form onSubmit={handleSubmit}>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          <FormGroup>
            <Label>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.name@dmun.org"
              required
            />
          </FormGroup>
          <FormGroup>
            <Label>Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </FormGroup>
          <Button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </Form>
      </LoginCard>
    </LoginContainer>
  );
};

export default ExecutivesLogin;

