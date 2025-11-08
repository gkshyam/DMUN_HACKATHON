import { useState } from 'react';
import styled from 'styled-components';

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
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-family: var(--andover-font-serif);
  font-size: 2.5rem;
  color: ${DARK_BLUE};
  margin: 0 0 1rem 0;
  text-align: center;
`;

const Subtitle = styled.p`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: ${DARK_BLUE};
  opacity: 0.7;
  text-align: center;
  margin: 0 0 3rem 0;
`;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2.5rem;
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
  font-size: 1rem;
  color: ${DARK_BLUE};
  font-weight: 500;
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

const FileInput = styled.input`
  padding: 0.75rem;
  border: 2px dashed rgba(0, 33, 71, 0.3);
  border-radius: 8px;
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  color: ${DARK_BLUE};
  cursor: pointer;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${ABBOT_BLUE};
  }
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

const ResultsCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const ScoreDisplay = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const ScoreValue = styled.div`
  font-family: var(--andover-font-serif);
  font-size: 4rem;
  color: ${props => {
    if (props.score >= 80) return '#4caf50';
    if (props.score >= 60) return '#ff9800';
    return '#d32f2f';
  }};
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const ScoreLabel = styled.div`
  font-family: var(--andover-font-sans);
  font-size: 1.2rem;
  color: ${DARK_BLUE};
  opacity: 0.7;
`;

const FeedbackSection = styled.div`
  margin-bottom: 2rem;
`;

const FeedbackTitle = styled.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.4rem;
  color: ${DARK_BLUE};
  margin: 0 0 1rem 0;
`;

const FeedbackList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FeedbackItem = styled.li`
  padding: 1rem;
  background: ${PAGE_BACKGROUND};
  border-radius: 8px;
  border-left: 4px solid ${props => {
    if (props.type === 'positive') return '#4caf50';
    if (props.type === 'warning') return '#ff9800';
    return '#d32f2f';
  }};
`;

const FeedbackText = styled.div`
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  color: ${DARK_BLUE};
  line-height: 1.6;
`;

const CriteriaSection = styled.div`
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid rgba(0, 33, 71, 0.1);
`;

const CriteriaTitle = styled.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.3rem;
  color: ${DARK_BLUE};
  margin: 0 0 1rem 0;
`;

const CriteriaList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const CriteriaItem = styled.li`
  font-family: var(--andover-font-sans);
  font-size: 0.95rem;
  color: ${DARK_BLUE};
  padding-left: 1.5rem;
  position: relative;

  &:before {
    content: "•";
    position: absolute;
    left: 0;
    color: ${ABBOT_BLUE};
    font-size: 1.2rem;
  }
`;

const DocumentAssistant = () => {
  const [documentType, setDocumentType] = useState('position-paper');
  const [file, setFile] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      if (validTypes.includes(selectedFile.type) || selectedFile.name.endsWith('.pdf') || selectedFile.name.endsWith('.doc') || selectedFile.name.endsWith('.docx') || selectedFile.name.endsWith('.txt')) {
        setFile(selectedFile);
      } else {
        alert('Please upload a PDF, DOC, DOCX, or TXT file');
      }
    }
  };

  const evaluateDocument = async (text, type) => {
    const feedback = [];
    let score = 100;

    if (type === 'position-paper') {
      const hasCountry = /country|delegation|representing/i.test(text);
      const hasTopic = /topic|issue|agenda|resolution/i.test(text);
      const hasPosition = /position|stance|view|opinion/i.test(text);
      const hasEvidence = /evidence|data|statistics|research|source/i.test(text);
      const hasSolutions = /solution|recommendation|proposal|action/i.test(text);
      const wordCount = text.split(/\s+/).length;

      if (!hasCountry) {
        feedback.push({ type: 'error', text: 'Missing: Country/Delegation identification. Position papers must clearly state which country you represent.' });
        score -= 15;
      } else {
        feedback.push({ type: 'positive', text: '✓ Country/Delegation identification is present.' });
      }

      if (!hasTopic) {
        feedback.push({ type: 'error', text: 'Missing: Clear topic/agenda item identification. Specify which topic your position paper addresses.' });
        score -= 15;
      } else {
        feedback.push({ type: 'positive', text: '✓ Topic/Agenda item is clearly identified.' });
      }

      if (!hasPosition) {
        feedback.push({ type: 'error', text: 'Missing: Clear position statement. Your position paper must articulate your country\'s stance on the issue.' });
        score -= 10;
      } else {
        feedback.push({ type: 'positive', text: '✓ Position statement is present.' });
      }

      if (!hasEvidence) {
        feedback.push({ type: 'warning', text: 'Warning: Limited evidence or data. Strong position papers include statistics, historical context, or research to support arguments.' });
        score -= 10;
      } else {
        feedback.push({ type: 'positive', text: '✓ Evidence and data are included to support arguments.' });
      }

      if (!hasSolutions) {
        feedback.push({ type: 'warning', text: 'Warning: Missing proposed solutions. Position papers should include recommendations or proposed actions.' });
        score -= 10;
      } else {
        feedback.push({ type: 'positive', text: '✓ Proposed solutions or recommendations are included.' });
      }

      if (wordCount < 300) {
        feedback.push({ type: 'warning', text: `Length: Document is ${wordCount} words. Position papers typically should be 300-600 words for comprehensive coverage.` });
        score -= 5;
      } else if (wordCount > 1000) {
        feedback.push({ type: 'warning', text: `Length: Document is ${wordCount} words. Consider condensing to maintain clarity and focus (recommended: 300-600 words).` });
        score -= 5;
      } else {
        feedback.push({ type: 'positive', text: `✓ Document length (${wordCount} words) is appropriate.` });
      }

      const hasStructure = /introduction|background|position|conclusion/i.test(text);
      if (!hasStructure) {
        feedback.push({ type: 'warning', text: 'Structure: Consider organizing your position paper with clear sections (Introduction, Background, Position, Conclusion).' });
        score -= 5;
      } else {
        feedback.push({ type: 'positive', text: '✓ Document appears to have clear structural organization.' });
      }
    } else if (type === 'draft-resolution') {
      const hasPreambulatory = /preambulatory|preamble|recognizing|noting|acknowledging/i.test(text);
      const hasOperative = /operative|clause|resolves|decides|urges|recommends/i.test(text);
      const hasSponsors = /sponsor|co-sponsor|signatory/i.test(text);
      const hasNumbering = /\d+\.|\([a-z]\)|\([0-9]\)/i.test(text);

      if (!hasPreambulatory) {
        feedback.push({ type: 'error', text: 'Missing: Preambulatory clauses. Draft resolutions must include preambulatory clauses that provide context and justification.' });
        score -= 20;
      } else {
        feedback.push({ type: 'positive', text: '✓ Preambulatory clauses are present.' });
      }

      if (!hasOperative) {
        feedback.push({ type: 'error', text: 'Missing: Operative clauses. Draft resolutions must include operative clauses that specify actions to be taken.' });
        score -= 20;
      } else {
        feedback.push({ type: 'positive', text: '✓ Operative clauses are present.' });
      }

      if (!hasSponsors) {
        feedback.push({ type: 'warning', text: 'Warning: Missing sponsor information. Draft resolutions should list sponsoring and co-sponsoring countries.' });
        score -= 10;
      } else {
        feedback.push({ type: 'positive', text: '✓ Sponsor information is included.' });
      }

      if (!hasNumbering) {
        feedback.push({ type: 'warning', text: 'Formatting: Consider using proper numbering for clauses (e.g., 1., 2., or (a), (b)).' });
        score -= 5;
      } else {
        feedback.push({ type: 'positive', text: '✓ Proper clause numbering is used.' });
      }
    } else if (type === 'working-paper') {
      const hasProblem = /problem|issue|challenge|concern/i.test(text);
      const hasAnalysis = /analysis|examine|investigate|evaluate/i.test(text);
      const hasRecommendations = /recommendation|suggestion|proposal|solution/i.test(text);

      if (!hasProblem) {
        feedback.push({ type: 'error', text: 'Missing: Problem statement. Working papers should clearly identify the issue being addressed.' });
        score -= 20;
      } else {
        feedback.push({ type: 'positive', text: '✓ Problem statement is present.' });
      }

      if (!hasAnalysis) {
        feedback.push({ type: 'error', text: 'Missing: Analysis section. Working papers should include detailed analysis of the issue.' });
        score -= 20;
      } else {
        feedback.push({ type: 'positive', text: '✓ Analysis section is included.' });
      }

      if (!hasRecommendations) {
        feedback.push({ type: 'warning', text: 'Warning: Missing recommendations. Working papers should propose recommendations or next steps.' });
        score -= 15;
      } else {
        feedback.push({ type: 'positive', text: '✓ Recommendations are included.' });
      }
    } else if (type === 'op-ed') {
      const hasOpinion = /opinion|view|believe|argue|contend/i.test(text);
      const hasEvidence = /evidence|example|case|instance|data/i.test(text);
      const hasEngagement = /engaging|compelling|persuasive|convincing/i.test(text);
      const wordCount = text.split(/\s+/).length;

      if (!hasOpinion) {
        feedback.push({ type: 'error', text: 'Missing: Clear opinion or argument. Op-Eds should present a strong, clear viewpoint.' });
        score -= 20;
      } else {
        feedback.push({ type: 'positive', text: '✓ Clear opinion or argument is presented.' });
      }

      if (!hasEvidence) {
        feedback.push({ type: 'warning', text: 'Warning: Limited evidence or examples. Strong Op-Eds use evidence and examples to support arguments.' });
        score -= 15;
      } else {
        feedback.push({ type: 'positive', text: '✓ Evidence and examples are used effectively.' });
      }

      if (wordCount < 500) {
        feedback.push({ type: 'warning', text: `Length: Document is ${wordCount} words. Op-Eds typically range from 500-1000 words for comprehensive coverage.` });
        score -= 10;
      } else {
        feedback.push({ type: 'positive', text: `✓ Document length (${wordCount} words) is appropriate.` });
      }
    }

    score = Math.max(0, Math.min(100, score));
    return { score, feedback };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please select a file');
      return;
    }

    setLoading(true);
    setResults(null);

    try {
      const text = await new Promise((resolve, reject) => {
        if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target.result);
          reader.onerror = reject;
          reader.readAsText(file);
        } else if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
          alert('PDF text extraction is limited. For best results, please convert your PDF to text format or copy-paste the content.');
          resolve('');
        } else {
          alert('Document format detected. For best results with DOC/DOCX files, please copy-paste the text content or convert to text format.');
          resolve('');
        }
      });

      if (!text && (file.type === 'application/pdf' || file.name.endsWith('.pdf') || file.name.endsWith('.doc') || file.name.endsWith('.docx'))) {
        const manualText = prompt('Please paste the text content of your document here:');
        if (manualText) {
          const evaluation = await evaluateDocument(manualText, documentType);
          setResults(evaluation);
        }
      } else if (text) {
        const evaluation = await evaluateDocument(text, documentType);
        setResults(evaluation);
      }
    } catch (error) {
      alert('Error reading file. Please try again or paste the text content manually.');
      const manualText = prompt('Please paste the text content of your document here:');
      if (manualText) {
        const evaluation = await evaluateDocument(manualText, documentType);
        setResults(evaluation);
      }
    }

    setLoading(false);
  };

  const getCriteria = (type) => {
    if (type === 'position-paper') {
      return [
        'Country/Delegation identification',
        'Clear topic/agenda item',
        'Articulated position statement',
        'Evidence and data to support arguments',
        'Proposed solutions or recommendations',
        'Appropriate length (300-600 words)',
        'Clear structural organization'
      ];
    } else if (type === 'draft-resolution') {
      return [
        'Preambulatory clauses providing context',
        'Operative clauses specifying actions',
        'Proper formatting and numbering',
        'Sponsor and co-sponsor information',
        'Clear and actionable language'
      ];
    } else if (type === 'working-paper') {
      return [
        'Problem statement',
        'Detailed analysis',
        'Recommendations or next steps',
        'Clear structure and organization'
      ];
    } else {
      return [
        'Clear opinion or argument',
        'Evidence and examples',
        'Engaging and persuasive writing',
        'Appropriate length (500-1000 words)'
      ];
    }
  };

  return (
    <Container>
      <ContentWrapper>
        <Title>Document Draft Assistant</Title>
        <Subtitle>Upload your MUN document for evaluation and feedback</Subtitle>

        <Card>
          <CardTitle>Upload Document</CardTitle>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Document Type</Label>
              <Select value={documentType} onChange={(e) => setDocumentType(e.target.value)}>
                <option value="position-paper">Position Paper</option>
                <option value="draft-resolution">Draft Resolution</option>
                <option value="working-paper">Working Paper</option>
                <option value="op-ed">Op-Ed</option>
              </Select>
            </FormGroup>
            <FormGroup>
              <Label>Upload File (PDF, DOC, DOCX, or TXT)</Label>
              <FileInput
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileChange}
              />
              {file && (
                <div style={{ fontFamily: 'var(--andover-font-sans)', color: DARK_BLUE, marginTop: '0.5rem' }}>
                  Selected: {file.name}
                </div>
              )}
            </FormGroup>
            <Button type="submit" disabled={loading || !file}>
              {loading ? 'Evaluating...' : 'Evaluate Document'}
            </Button>
          </Form>
        </Card>

        {results && (
          <ResultsCard>
            <ScoreDisplay>
              <ScoreValue score={results.score}>{results.score}/100</ScoreValue>
              <ScoreLabel>Overall Score</ScoreLabel>
            </ScoreDisplay>

            <FeedbackSection>
              <FeedbackTitle>Feedback</FeedbackTitle>
              <FeedbackList>
                {results.feedback.map((item, index) => (
                  <FeedbackItem key={index} type={item.type}>
                    <FeedbackText>{item.text}</FeedbackText>
                  </FeedbackItem>
                ))}
              </FeedbackList>
            </FeedbackSection>

            <CriteriaSection>
              <CriteriaTitle>Evaluation Criteria for {documentType === 'position-paper' ? 'Position Paper' : documentType === 'draft-resolution' ? 'Draft Resolution' : documentType === 'working-paper' ? 'Working Paper' : 'Op-Ed'}</CriteriaTitle>
              <CriteriaList>
                {getCriteria(documentType).map((criterion, index) => (
                  <CriteriaItem key={index}>{criterion}</CriteriaItem>
                ))}
              </CriteriaList>
            </CriteriaSection>
          </ResultsCard>
        )}
      </ContentWrapper>
    </Container>
  );
};

export default DocumentAssistant;

