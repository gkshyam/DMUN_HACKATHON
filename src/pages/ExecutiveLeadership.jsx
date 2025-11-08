import styled from 'styled-components';
import { Link } from 'react-router-dom';

const DARK_BLUE = '#002147';
const ABBOT_BLUE = '#44b8f3';
const PAGE_BACKGROUND = '#E7F1FA';

const Container = styled.div`
  min-height: 100vh;
  background: ${PAGE_BACKGROUND};
  padding: 2rem;
  padding-top: 90px;
`;

const ContentWrapper = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-family: var(--andover-font-serif);
  font-size: 3rem;
  color: ${DARK_BLUE};
  margin: 0 0 1rem 0;
  text-align: center;
`;

const Subtitle = styled.p`
  font-family: var(--andover-font-sans);
  font-size: 1.2rem;
  color: ${DARK_BLUE};
  opacity: 0.7;
  text-align: center;
  margin: 0 0 4rem 0;
`;

const LeadershipGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const LeaderCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
`;

const LeaderImage = styled.img`
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1.5rem;
  border: 4px solid ${ABBOT_BLUE};
`;

const LeaderName = styled.h2`
  font-family: var(--andover-font-serif);
  font-size: 1.8rem;
  color: ${DARK_BLUE};
  margin: 0 0 0.5rem 0;
`;

const LeaderTitle = styled.p`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: ${ABBOT_BLUE};
  font-weight: 600;
  margin: 0 0 1rem 0;
`;

const LeaderDescription = styled.p`
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  color: ${DARK_BLUE};
  opacity: 0.8;
  line-height: 1.6;
  margin: 0 0 1.5rem 0;
`;

const LeaderLinks = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const LeaderLink = styled.a`
  padding: 0.5rem 1rem;
  background: ${DARK_BLUE};
  color: white;
  border-radius: 6px;
  font-family: var(--andover-font-sans);
  font-size: 0.9rem;
  text-decoration: none;
  transition: background 0.2s;

  &:hover {
    background: ${ABBOT_BLUE};
  }
`;

const SectionTitle = styled.h2`
  font-family: var(--andover-font-serif);
  font-size: 2rem;
  color: ${DARK_BLUE};
  margin: 4rem 0 2rem 0;
  text-align: center;
`;

const executiveTeam = [
  {
    id: 1,
    name: 'Jaewon Choi',
    title: 'Founder & Executive Director',
    description: 'Leading the DMUN Foundation with vision and dedication, Mr. Choi has been instrumental in establishing the organization as a premier Model UN platform. His commitment to youth empowerment and global education drives the foundation\'s mission forward.',
    image: '/jaewon-picture.jpg',
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jaewon-choi' },
      { label: 'Email', url: 'mailto:jaewon.choi@dmun.org' }
    ]
  },
  {
    id: 2,
    name: 'Harshan M V',
    title: 'Deputy Executive Director',
    description: 'As Deputy Executive Director, Mr. Harshan brings extensive experience in program development and strategic planning. He plays a crucial role in expanding the foundation\'s reach and impact across global communities.',
    image: '/atharv-singh-professional.jpeg',
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/harshan-mv' },
      { label: 'Email', url: 'mailto:harshan.mv@dmun.org' }
    ]
  },
  {
    id: 3,
    name: 'Ishaan Bajaj',
    title: 'Programs Associate',
    description: 'Mr. Bajaj oversees the development and implementation of various programs, ensuring they meet the highest standards of quality and effectiveness. His dedication to creating meaningful educational experiences is evident in all program initiatives.',
    image: '/jacob-picture.jpg',
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ishaan-bajaj' },
      { label: 'Email', url: 'mailto:ishaan.bajaj@dmun.org' }
    ]
  }
];

const ExecutiveLeadership = () => {
  return (
    <Container>
      <ContentWrapper>
        <Title>Executive Leadership</Title>
        <Subtitle>Meet the dedicated team leading the DMUN Foundation</Subtitle>

        <LeadershipGrid>
          {executiveTeam.map((leader) => (
            <LeaderCard key={leader.id}>
              <LeaderImage 
                src={leader.image} 
                alt={leader.name}
                onError={(e) => {
                  e.target.src = '/dmun-logo.png';
                }}
              />
              <LeaderName>{leader.name}</LeaderName>
              <LeaderTitle>{leader.title}</LeaderTitle>
              <LeaderDescription>{leader.description}</LeaderDescription>
              <LeaderLinks>
                {leader.links.map((link, index) => (
                  <LeaderLink 
                    key={index} 
                    href={link.url} 
                    target={link.url.startsWith('http') ? '_blank' : undefined}
                    rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {link.label}
                  </LeaderLink>
                ))}
              </LeaderLinks>
            </LeaderCard>
          ))}
        </LeadershipGrid>

        <SectionTitle>Our Mission</SectionTitle>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2.5rem',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          fontFamily: 'var(--andover-font-sans)',
          fontSize: '1.1rem',
          color: DARK_BLUE,
          lineHeight: '1.8',
          textAlign: 'center',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          The DMUN Foundation is committed to empowering youth through Model United Nations programs, 
          fostering global citizenship, and building the next generation of leaders. Our executive team 
          works tirelessly to ensure that every delegate has access to high-quality educational experiences 
          that prepare them for global challenges and opportunities.
        </div>
      </ContentWrapper>
    </Container>
  );
};

export default ExecutiveLeadership;

