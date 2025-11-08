import styled from 'styled-components';

const DARK_BLUE = '#002147';

const FooterBar = styled.footer`
  background: var(--andover-blue);
  color: ${DARK_BLUE};
  padding: 0;
  font-family: var(--andover-font-serif);
  width: 100%;
`;

const FooterContentWrapper = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 3rem 5vw 2rem;

  @media (max-width: 768px) {
    padding: 2rem 3vw 1.5rem;
  }
`;

const TakeActionHeading = styled.h3`
  font-style: italic;
  font-family: var(--andover-font-serif);
  text-align: left;
  margin: 0;
  color: ${DARK_BLUE};
  font-size: 1.8rem;
  white-space: nowrap;

  @media (max-width: 768px) {
    text-align: center;
    font-size: 1.5rem;
    white-space: normal;
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
    gap: 0.75rem;
  }
`;

const ActionBtn = styled.a`
  border: 2px solid ${DARK_BLUE};
  border-radius: 50px;
  padding: 0.75rem 2rem;
  color: ${DARK_BLUE};
  font-size: 1rem;
  font-family: var(--andover-font-serif);
  margin: 0;
  background: none;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    background: ${DARK_BLUE};
    color: var(--andover-blue);
  }

  @media (max-width: 768px) {
    padding: 0.6rem 1.5rem;
    font-size: 0.9rem;
  }
`;

const Divider = styled.div`
  border-bottom: 1px dotted var(--andover-accent);
  width: 100%;
  margin: 2rem auto;
`;

const MainFooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr 1fr;
  gap: 3rem;
  padding-bottom: 2rem;
  align-items: start;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const LogoBranding = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: 768px) {
    align-items: center;
  }
`;

const FooterLogo = styled.img`
  width: 80px;
  height: 80px;
  margin: 0 0 1rem 0;
  object-fit: contain;

  @media (max-width: 768px) {
    margin: 0 auto 1rem auto;
  }
`;

const InstitutionName = styled.div`
  color: ${DARK_BLUE};
  font-family: var(--andover-font-serif);
  margin-bottom: 0;
  text-align: left;
  font-size: 1.1rem;
  font-weight: bold;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const ContactSection = styled.div`
  text-align: left;
  color: ${DARK_BLUE};
  font-family: var(--andover-font-sans);
  font-size: 0.9rem;
  line-height: 1.8;

  p {
    margin: 0 0 0.8rem 0;
    font-size: 0.9rem;
  }

  div {
    margin-bottom: 0.4rem;
    font-size: 0.9rem;
  }

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const SectionTitle = styled.h4`
  font-family: var(--andover-font-serif);
  font-size: 1rem;
  font-weight: bold;
  color: ${DARK_BLUE};
  margin: 0 0 1rem 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const QuickLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  align-items: flex-start;

  @media (max-width: 768px) {
    align-items: center;
  }
`;

const QuickLink = styled.a`
  color: ${DARK_BLUE};
  font-size: 0.9rem;
  font-family: var(--andover-font-sans);
  text-decoration: none;
  transition: text-decoration 0.2s;

  &:hover {
    text-decoration: underline;
  }
`;

const Socials = styled.div`
  margin-top: 1.5rem;
  display: flex;
  justify-content: flex-start;
  gap: 1rem;

  @media (max-width: 768px) {
    justify-content: center;
    margin-top: 1rem;
  }
`;

const SocialIcon = styled.a`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.1);
  }

  img {
    width: 28px;
    height: 28px;
    object-fit: contain;
  }
`;

const ActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  padding-bottom: 1.5rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding-bottom: 1rem;
  }
`;

const CopyrightText = styled.div`
  text-align: center;
  color: var(--andover-accent);
  font-family: var(--andover-font-sans);
  font-size: 0.85rem;
  padding: 1.5rem 0;
  width: 100%;
  background: var(--andover-blue);
  border-top: 1px solid rgba(0, 33, 71, 0.1);
`;

const Footer = () => (
  <FooterBar>
    <FooterContentWrapper>
      <ActionRow>
        <TakeActionHeading>Take Action…</TakeActionHeading>
        <Actions>
          <ActionBtn href="https://mymun.com">REGISTER</ActionBtn>
          <ActionBtn href="/volunteer">VOLUNTEER</ActionBtn>
          <ActionBtn href="/donate">GIVE</ActionBtn>
        </Actions>
      </ActionRow>
      <Divider />
      <MainFooterGrid>
        <LogoBranding>
          <FooterLogo src="/dmun-white-logo.png" alt="DMUN Foundation Logo" />
          <InstitutionName>DMUN Foundation</InstitutionName>
          <ContactSection style={{ marginTop: '1rem', fontSize: '0.85rem' }}>
            <div>Secretariat of the DMUN Foundation</div>
            <div>Division on Administrative Management</div>
          </ContactSection>
        </LogoBranding>

        <ContactSection>
          <SectionTitle>Contact</SectionTitle>
          <p>
            4th Floor, 12 Gangnamdaero 156-gil,<br />
            Gangnam, Seoul, Republic of Korea
          </p>
          <div>+82-10-5696-8302</div>
          <div>enquiries@dmun.org</div>
          <div>www.dmun.org</div>
        </ContactSection>

        <div>
          <SectionTitle>Quick Links</SectionTitle>
          <QuickLinks>
            <QuickLink href="/donor-relations">Donor Relations</QuickLink>
            <QuickLink href="/integrity">Integrity</QuickLink>
            <QuickLink href="/newsroom">News</QuickLink>
            <QuickLink href="/Membership">Membership</QuickLink>
            <QuickLink href="https://docs.google.com/document/d/1QTCCh-nEZfUvIFdN0KzOfbDRWMk05jKL6IOv9okRB5c/edit?usp=sharing">Privacy Policy</QuickLink>
            <QuickLink href="https://docs.google.com/document/d/1QTCCh-nEZfUvIFdN0KzOfbDRWMk05jKL6IOv9okRB5c/edit?usp=sharing">Terms of Use</QuickLink>
          </QuickLinks>
          <Socials>
            <SocialIcon href="https://www.instagram.com/discovermun/" target="_blank" rel="noopener noreferrer">
              <img src="/instagram-icon.png" alt="Instagram" />
            </SocialIcon>
            <SocialIcon href="https://www.linkedin.com/company/dmun-foundation/" target="_blank" rel="noopener noreferrer">
              <img src="/linkedin-icon.png" alt="LinkedIn" />
            </SocialIcon>
            <SocialIcon href="https://www.youtube.com/@dmunfoundation" target="_blank" rel="noopener noreferrer">
              <img src="/Youtube-icon.png" alt="Youtube" />
            </SocialIcon>
          </Socials>
        </div>
      </MainFooterGrid>
    </FooterContentWrapper>
    <CopyrightText>© 2025 DMUN Foundation, All Rights Reserved.</CopyrightText>
  </FooterBar>
);

export default Footer;