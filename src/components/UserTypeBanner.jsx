import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { useUserType } from '../context/UserTypeContext';

const BannerContainer = styled.div`
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  background: ${props => props.color || '#44b8f3'};
  color: white;
  padding: 1rem 2rem;
  z-index: 9998;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    padding: 0.75rem 1rem;
    flex-direction: column;
    text-align: center;
  }
`;

const BannerText = styled.div`
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

const BannerLink = styled(Link)`
  padding: 0.5rem 1.5rem;
  background: white;
  color: ${props => props.color || '#44b8f3'};
  border-radius: 6px;
  font-family: var(--andover-font-sans);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
  white-space: nowrap;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 768px) {
    padding: 0.4rem 1.2rem;
    font-size: 0.85rem;
  }
`;

const CloseButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  transition: background 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

const UserTypeBanner = () => {
  const { userType, getRuleForUserType } = useUserType();
  const [showBanner, setShowBanner] = useState(false);
  const [bannerData, setBannerData] = useState(null);

  useEffect(() => {
    if (userType) {
      const rule = getRuleForUserType(userType);
      if (rule && rule.banner && rule.banner.show) {
        const dismissed = localStorage.getItem(`banner_dismissed_${userType}`);
        if (!dismissed) {
          setBannerData(rule.banner);
          setShowBanner(true);
        }
      }
    }
  }, [userType, getRuleForUserType]);

  const handleClose = () => {
    setShowBanner(false);
    if (userType) {
      localStorage.setItem(`banner_dismissed_${userType}`, 'true');
    }
  };

  if (!showBanner || !bannerData) return null;

  return (
    <BannerContainer color={bannerData.color}>
      <BannerText>{bannerData.text}</BannerText>
      {bannerData.link && (
        <BannerLink to={bannerData.link} color={bannerData.color}>
          Learn More
        </BannerLink>
      )}
      <CloseButton onClick={handleClose}>×</CloseButton>
    </BannerContainer>
  );
};

export default UserTypeBanner;

