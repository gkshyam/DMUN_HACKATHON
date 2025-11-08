import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { useUserType } from '../context/UserTypeContext';

const DARK_BLUE = '#002147';
const ABBOT_BLUE = '#44b8f3';
const PAGE_BACKGROUND = '#E7F1FA';

const DashboardContainer = styled.div`
  min-height: 100vh;
  background: ${PAGE_BACKGROUND};
  padding: 2rem;
  padding-top: 90px;
`;

const ContentWrapper = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  font-family: var(--andover-font-serif);
  font-size: 2.5rem;
  color: ${DARK_BLUE};
  margin: 0;
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  background: ${DARK_BLUE};
  color: white;
  border: none;
  border-radius: 8px;
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: ${ABBOT_BLUE};
  }
`;

const Tabs = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  border-bottom: 2px solid rgba(0, 33, 71, 0.1);
  flex-wrap: wrap;
`;

const Tab = styled.button`
  padding: 1rem 1.5rem;
  background: none;
  border: none;
  border-bottom: 3px solid ${props => props.active ? DARK_BLUE : 'transparent'};
  color: ${props => props.active ? DARK_BLUE : 'rgba(0, 33, 71, 0.6)'};
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  font-weight: ${props => props.active ? '600' : '400'};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    color: ${DARK_BLUE};
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const CardTitle = styled.h2`
  font-family: var(--andover-font-serif);
  font-size: 1.8rem;
  color: ${DARK_BLUE};
  margin: 0 0 1.5rem 0;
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

const TextArea = styled.textarea`
  padding: 0.75rem 1rem;
  border: 2px solid rgba(0, 33, 71, 0.2);
  border-radius: 8px;
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  color: ${DARK_BLUE};
  min-height: 120px;
  resize: vertical;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${ABBOT_BLUE};
  }
`;

const Select = styled.select`
  padding: 0.75rem 1rem;
  border: 2px solid rgba(0, 33, 71, 0.2);
  border-radius: 8px;
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  color: ${DARK_BLUE};
  background: white;
  cursor: pointer;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${ABBOT_BLUE};
  }
`;

const UserList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const UserItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: ${PAGE_BACKGROUND};
  border-radius: 8px;
  flex-wrap: wrap;
  gap: 1rem;
`;

const UserInfo = styled.div`
  flex: 1;
`;

const UserName = styled.div`
  font-family: var(--andover-font-serif);
  font-size: 1.1rem;
  color: ${DARK_BLUE};
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const UserDetails = styled.div`
  font-family: var(--andover-font-sans);
  font-size: 0.9rem;
  color: rgba(0, 33, 71, 0.7);
`;

const RoleBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-family: var(--andover-font-sans);
  font-size: 0.85rem;
  font-weight: 600;
  background: ${props => {
    if (props.role === 'lead') return '#4caf50';
    if (props.role === 'co-lead') return '#2196f3';
    return 'rgba(0, 33, 71, 0.2)';
  }};
  color: ${props => {
    if (props.role === 'lead' || props.role === 'co-lead') return 'white';
    return DARK_BLUE;
  }};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const SmallButton = styled.button`
  padding: 0.5rem 1rem;
  background: ${props => props.variant === 'danger' ? '#d32f2f' : DARK_BLUE};
  color: white;
  border: none;
  border-radius: 6px;
  font-family: var(--andover-font-sans);
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: ${props => props.variant === 'danger' ? '#b71c1c' : ABBOT_BLUE};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const MessageList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const MessageItem = styled.div`
  padding: 1.5rem;
  background: ${PAGE_BACKGROUND};
  border-radius: 8px;
  border-left: 4px solid ${DARK_BLUE};
`;

const MessageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const MessageSender = styled.div`
  font-family: var(--andover-font-serif);
  font-size: 1.1rem;
  color: ${DARK_BLUE};
  font-weight: 600;
`;

const MessageTime = styled.div`
  font-family: var(--andover-font-sans);
  font-size: 0.85rem;
  color: rgba(0, 33, 71, 0.6);
`;

const MessageContent = styled.div`
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  color: ${DARK_BLUE};
  line-height: 1.6;
  white-space: pre-wrap;
`;

const ResponseButtons = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
`;

const ResponseButton = styled.button`
  padding: 0.5rem 1rem;
  background: white;
  border: 2px solid ${DARK_BLUE};
  border-radius: 6px;
  font-family: var(--andover-font-sans);
  font-size: 0.9rem;
  color: ${DARK_BLUE};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${DARK_BLUE};
    color: white;
  }
`;

const ExecutivesDashboard = () => {
  const { user, users, messages, logout, addUser, updateUserRole, sendMessage } = useAuth();
  const { rules, updateRules } = useUserType();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('messages');
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserTitle, setNewUserTitle] = useState('');
  const [messageText, setMessageText] = useState('');
  const [messageRecipient, setMessageRecipient] = useState('all');
  const [ruleJson, setRuleJson] = useState('');

  if (!user) {
    navigate('/executives/login');
    return null;
  }

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUserEmail.endsWith('@dmun.org')) {
      alert('Only @dmun.org email addresses are allowed');
      return;
    }
    addUser({
      name: newUserName,
      email: newUserEmail,
      title: newUserTitle
    });
    setNewUserName('');
    setNewUserEmail('');
    setNewUserTitle('');
    alert('User added successfully');
  };

  const handleAssignCoLead = (userId) => {
    if (user.role !== 'lead') {
      alert('Only the Lead can assign Co-Lead');
      return;
    }
    updateUserRole(userId, 'co-lead');
    alert('Co-Lead assigned successfully');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    sendMessage({
      from: user.name,
      fromEmail: user.email,
      to: messageRecipient,
      content: messageText
    });
    setMessageText('');
    setMessageRecipient('all');
    alert('Message sent successfully');
  };

  const canManageUsers = user.role === 'lead' || user.role === 'co-lead';
  const canSendMessages = user.role === 'lead' || user.role === 'co-lead';
  const canManageRules = user.role === 'lead';

  const handleUploadRules = (e) => {
    e.preventDefault();
    try {
      const parsedRules = JSON.parse(ruleJson);
      if (Array.isArray(parsedRules)) {
        updateRules(parsedRules);
        setRuleJson('');
        alert('Rules updated successfully');
      } else {
        alert('Rules must be an array');
      }
    } catch (error) {
      alert('Invalid JSON format. Please check your rules.');
    }
  };

  return (
    <DashboardContainer>
      <ContentWrapper>
        <Header>
          <Title>Executive Dashboard</Title>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--andover-font-sans)', color: DARK_BLUE }}>
                {user.name} ({user.role === 'lead' ? 'Lead' : user.role === 'co-lead' ? 'Co-Lead' : 'User'})
              </span>
            </div>
            <Button onClick={() => { logout(); navigate('/executives/login'); }}>
              Logout
            </Button>
          </div>
        </Header>

        <Tabs>
          <Tab active={activeTab === 'messages'} onClick={() => setActiveTab('messages')}>
            Messages
          </Tab>
          {canManageUsers && (
            <Tab active={activeTab === 'users'} onClick={() => setActiveTab('users')}>
              User Management
            </Tab>
          )}
          {canSendMessages && (
            <Tab active={activeTab === 'send'} onClick={() => setActiveTab('send')}>
              Send Message
            </Tab>
          )}
          {canManageRules && (
            <Tab active={activeTab === 'rules'} onClick={() => setActiveTab('rules')}>
              Site Rules
            </Tab>
          )}
        </Tabs>

        {activeTab === 'messages' && (
          <Card>
            <CardTitle>Messages</CardTitle>
            {messages.length === 0 ? (
              <p style={{ fontFamily: 'var(--andover-font-sans)', color: DARK_BLUE, opacity: 0.7 }}>
                No messages yet
              </p>
            ) : (
              <MessageList>
                {messages.map((msg) => (
                  <MessageItem key={msg.id}>
                    <MessageHeader>
                      <MessageSender>{msg.from}</MessageSender>
                      <MessageTime>{new Date(msg.timestamp).toLocaleString()}</MessageTime>
                    </MessageHeader>
                    <MessageContent>{msg.content}</MessageContent>
                    {user.role === 'user' && (
                      <ResponseButtons>
                        <ResponseButton>Yes</ResponseButton>
                        <ResponseButton>No</ResponseButton>
                        <ResponseButton>Maybe</ResponseButton>
                        <ResponseButton>Discussion Needed</ResponseButton>
                      </ResponseButtons>
                    )}
                  </MessageItem>
                ))}
              </MessageList>
            )}
          </Card>
        )}

        {activeTab === 'users' && canManageUsers && (
          <Card>
            <CardTitle>User Management</CardTitle>
            {user.role === 'lead' && (
              <Form onSubmit={handleAddUser} style={{ marginBottom: '2rem' }}>
                <FormGroup>
                  <Label>Add New User</Label>
                  <Input
                    type="text"
                    placeholder="Full Name"
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <Input
                    type="email"
                    placeholder="email@dmun.org"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <Input
                    type="text"
                    placeholder="Title/Role"
                    value={newUserTitle}
                    onChange={(e) => setNewUserTitle(e.target.value)}
                    required
                  />
                </FormGroup>
                <Button type="submit">Add User</Button>
              </Form>
            )}
            <UserList>
              {users.map((u) => (
                <UserItem key={u.id}>
                  <UserInfo>
                    <UserName>{u.name}</UserName>
                    <UserDetails>
                      {u.email} • {u.title}
                    </UserDetails>
                  </UserInfo>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <RoleBadge role={u.role}>
                      {u.role === 'lead' ? 'Lead' : u.role === 'co-lead' ? 'Co-Lead' : 'User'}
                    </RoleBadge>
                    {user.role === 'lead' && u.role !== 'lead' && (
                      <ActionButtons>
                        {u.role !== 'co-lead' && (
                          <SmallButton onClick={() => handleAssignCoLead(u.id)}>
                            Assign Co-Lead
                          </SmallButton>
                        )}
                      </ActionButtons>
                    )}
                  </div>
                </UserItem>
              ))}
            </UserList>
          </Card>
        )}

        {activeTab === 'send' && canSendMessages && (
          <Card>
            <CardTitle>Send Message</CardTitle>
            <Form onSubmit={handleSendMessage}>
              <FormGroup>
                <Label>Recipient</Label>
                <Select
                  value={messageRecipient}
                  onChange={(e) => setMessageRecipient(e.target.value)}
                >
                  <option value="all">All Users</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.email}>
                      {u.name}
                    </option>
                  ))}
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>Message</Label>
                <TextArea
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Enter your message..."
                  required
                />
              </FormGroup>
              <Button type="submit">Send Message</Button>
            </Form>
          </Card>
        )}

        {activeTab === 'rules' && canManageRules && (
          <Card>
            <CardTitle>Site Orchestration Rules</CardTitle>
            <p style={{ fontFamily: 'var(--andover-font-sans)', color: DARK_BLUE, marginBottom: '1.5rem', opacity: 0.8 }}>
              Upload rules to customize the website layout based on user type (delegate, parent, educator).
            </p>
            <Form onSubmit={handleUploadRules}>
              <FormGroup>
                <Label>Current Rules (JSON)</Label>
                <TextArea
                  value={ruleJson || JSON.stringify(rules, null, 2)}
                  onChange={(e) => setRuleJson(e.target.value)}
                  placeholder='[{"userType": "delegate", "banner": {"show": true, "text": "...", "link": "...", "color": "..."}, "content": {...}}]'
                  style={{ fontFamily: 'monospace', fontSize: '0.9rem' }}
                  rows={15}
                />
              </FormGroup>
              <Button type="submit">Update Rules</Button>
            </Form>
            <div style={{ marginTop: '2rem', padding: '1rem', background: PAGE_BACKGROUND, borderRadius: '8px' }}>
              <h3 style={{ fontFamily: 'var(--andover-font-serif)', color: DARK_BLUE, marginBottom: '0.5rem' }}>
                Example Rule Format:
              </h3>
              <pre style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: DARK_BLUE, whiteSpace: 'pre-wrap' }}>
{`[
  {
    "userType": "delegate",
    "banner": {
      "show": true,
      "text": "Register for our next conference!",
      "link": "/programs",
      "color": "#44b8f3"
    },
    "content": {
      "modifyWording": false
    }
  }
]`}
              </pre>
            </div>
          </Card>
        )}
      </ContentWrapper>
    </DashboardContainer>
  );
};

export default ExecutivesDashboard;

