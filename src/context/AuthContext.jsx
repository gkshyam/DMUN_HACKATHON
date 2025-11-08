import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('dmun_user');
    const storedUsers = localStorage.getItem('dmun_users');
    const storedMessages = localStorage.getItem('dmun_messages');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      const defaultUsers = [
        { id: '1', email: 'jaewon.choi@dmun.org', name: 'Jaewon Choi', role: 'lead', title: 'Founder & Executive Director' },
        { id: '2', email: 'harshan.mv@dmun.org', name: 'Harshan M V', role: 'co-lead', title: 'Deputy Executive Director' },
        { id: '3', email: 'ishaan.bajaj@dmun.org', name: 'Ishaan Bajaj', role: 'user', title: 'Programs Associate' }
      ];
      setUsers(defaultUsers);
      localStorage.setItem('dmun_users', JSON.stringify(defaultUsers));
    }
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    }
  }, []);

  const login = (email, password) => {
    const foundUser = users.find(u => u.email === email);
    if (!foundUser) {
      return { success: false, error: 'User not found' };
    }
    if (!email.endsWith('@dmun.org')) {
      return { success: false, error: 'Only @dmun.org email addresses are allowed' };
    }
    
    const userData = { ...foundUser, password };
    setUser(userData);
    localStorage.setItem('dmun_user', JSON.stringify(userData));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('dmun_user');
  };

  const addUser = (userData) => {
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      role: 'user'
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('dmun_users', JSON.stringify(updatedUsers));
    return newUser;
  };

  const updateUserRole = (userId, newRole) => {
    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        return { ...u, role: newRole };
      }
      if (newRole === 'co-lead' && u.role === 'co-lead') {
        return { ...u, role: 'user' };
      }
      return u;
    });
    setUsers(updatedUsers);
    localStorage.setItem('dmun_users', JSON.stringify(updatedUsers));
  };

  const sendMessage = (messageData) => {
    const newMessage = {
      id: Date.now().toString(),
      ...messageData,
      timestamp: new Date().toISOString()
    };
    const updatedMessages = [newMessage, ...messages];
    setMessages(updatedMessages);
    localStorage.setItem('dmun_messages', JSON.stringify(updatedMessages));
  };

  const value = {
    user,
    users,
    messages,
    login,
    logout,
    addUser,
    updateUserRole,
    sendMessage
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

