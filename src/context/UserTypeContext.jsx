import { createContext, useContext, useState, useEffect } from 'react';

const UserTypeContext = createContext(null);

export const useUserType = () => {
  const context = useContext(UserTypeContext);
  if (!context) {
    throw new Error('useUserType must be used within UserTypeProvider');
  }
  return context;
};

export const UserTypeProvider = ({ children }) => {
  const [userType, setUserType] = useState(null);
  const [rules, setRules] = useState([]);

  useEffect(() => {
    const storedUserType = localStorage.getItem('dmun_user_type');
    const storedRules = localStorage.getItem('dmun_rules');
    
    if (storedUserType) {
      setUserType(storedUserType);
    } else {
      const detectedType = detectUserType();
      setUserType(detectedType);
      localStorage.setItem('dmun_user_type', detectedType);
    }
    
    if (storedRules) {
      setRules(JSON.parse(storedRules));
    } else {
      const defaultRules = [
        {
          userType: 'delegate',
          banner: {
            show: true,
            text: 'Register for our next conference! Early bird registration now open.',
            link: '/programs',
            color: '#44b8f3'
          },
          content: {
            modifyWording: false
          }
        },
        {
          userType: 'parent',
          banner: {
            show: true,
            text: 'Help your child/ward gain command over English and public speaking through Model UN.',
            link: '/programs',
            color: '#4caf50'
          },
          content: {
            modifyWording: true,
            wording: {
              'programs': 'Programs designed to help your child develop leadership skills',
              'advocacy': 'Teach your child about global issues and advocacy',
              'research': 'Educational resources for your child\'s learning journey'
            }
          }
        },
        {
          userType: 'educator',
          banner: {
            show: true,
            text: 'Bring Model UN to your classroom. Resources and support for educators.',
            link: '/programs',
            color: '#ff9800'
          },
          content: {
            modifyWording: false
          }
        }
      ];
      setRules(defaultRules);
      localStorage.setItem('dmun_rules', JSON.stringify(defaultRules));
    }
  }, []);

  const detectUserType = () => {
    const referrer = document.referrer;
    const path = window.location.pathname;
    
    if (path.includes('/programs') || path.includes('/conference')) {
      return 'delegate';
    }
    
    if (referrer.includes('parent') || referrer.includes('guardian')) {
      return 'parent';
    }
    
    if (referrer.includes('school') || referrer.includes('education')) {
      return 'educator';
    }
    
    return 'delegate';
  };

  const updateUserType = (type) => {
    setUserType(type);
    localStorage.setItem('dmun_user_type', type);
  };

  const updateRules = (newRules) => {
    setRules(newRules);
    localStorage.setItem('dmun_rules', JSON.stringify(newRules));
  };

  const getRuleForUserType = (type) => {
    return rules.find(rule => rule.userType === type) || null;
  };

  const value = {
    userType,
    rules,
    updateUserType,
    updateRules,
    getRuleForUserType
  };

  return <UserTypeContext.Provider value={value}>{children}</UserTypeContext.Provider>;
};

