import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Modal,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';

// Get the IP address from Expo's manifest
const getApiBaseUrl = () => {
  if (__DEV__) {
    // In development, use the IP from Expo's manifest
    const debuggerHost = Constants.expoConfig?.hostUri?.split(':')[0];
    console.log('Expo hostUri:', Constants.expoConfig?.hostUri);
    console.log('Debugger host:', debuggerHost);
    
    if (debuggerHost) {
      const apiUrl = `http://${debuggerHost}:3001`;
      console.log('Using API URL:', apiUrl);
      return apiUrl;
    }
    
    // Fallback - you may need to manually set your computer's IP address here
    // Replace '192.168.1.89' with your actual computer's IP address
    const fallbackIP = '192.168.1.89'; // Update this with your computer's IP
    const fallbackUrl = `http://${fallbackIP}:3001`;
    console.log('Using fallback API URL:', fallbackUrl);
    return fallbackUrl;
  }
  // Production URL
  return 'https://your-production-api.com';
};

const API_BASE_URL = getApiBaseUrl();

// Onboarding questions data
const onboardingQuestions = [
  // Section 1: Core Identity
  {
    id: 'political_identity',
    question: 'How would you describe your overall political identity?',
    type: 'single_choice',
    options: [
      'Very Liberal',
      'Liberal', 
      'Moderate',
      'Conservative',
      'Very Conservative',
      'Libertarian',
      'Apolitical / Independent',
      'Other'
    ],
    allowCustom: true
  },
  {
    id: 'identity_strength',
    question: 'How strongly do you identify with that label?',
    type: 'scale',
    scaleRange: [1, 10],
    scaleLabels: ['Not at all', 'Extremely strong']
  },
  {
    id: 'political_party',
    question: 'Which political party do you most often support?',
    type: 'single_choice',
    options: [
      'Democratic Party',
      'Republican Party',
      'Libertarian Party',
      'Green Party',
      'Independent / No affiliation',
      'Other'
    ],
    allowCustom: true
  },
  
  // Section 2: Social Issues
  {
    id: 'abortion_access',
    question: 'What is your stance on abortion access?',
    type: 'single_choice',
    options: [
      'Fully support access',
      'Support with restrictions',
      'Oppose except in specific cases',
      'Fully oppose'
    ]
  },
  {
    id: 'same_sex_marriage',
    question: 'What is your view on same-sex marriage?',
    type: 'single_choice',
    options: [
      'Fully support',
      'Neutral / No opinion',
      'Oppose'
    ]
  },
  {
    id: 'equality_importance',
    question: 'How important are gender and racial equality initiatives to you?',
    type: 'scale',
    scaleRange: [1, 10],
    scaleLabels: ['Not important', 'Extremely important']
  },
  
  // Section 3: Economic Policy
  {
    id: 'tax_structure',
    question: 'How should taxes be structured?',
    type: 'single_choice',
    options: [
      'Higher taxes on the wealthy',
      'Flat / fair tax',
      'Lower taxes across all brackets'
    ]
  },
  {
    id: 'welfare_stance',
    question: 'What is your stance on government welfare and social safety nets?',
    type: 'single_choice',
    options: [
      'Strongly support expansion',
      'Support current programs',
      'Favor reduction or privatization'
    ]
  },
  {
    id: 'minimum_wage',
    question: 'Should the minimum wage increase federally?',
    type: 'single_choice',
    options: [
      'Yes, significantly',
      'Slightly',
      'No, keep as is',
      'Abolish federal minimum wage'
    ]
  },
  
  // Section 4: Security & Governance
  {
    id: 'immigration_policy',
    question: 'How should immigration policy be handled?',
    type: 'single_choice',
    options: [
      'Pathway to citizenship',
      'Stricter border control',
      'Balanced reform'
    ]
  },
  {
    id: 'gun_rights',
    question: 'How do you feel about gun rights?',
    type: 'single_choice',
    options: [
      'Strongly pro-gun rights',
      'Support background checks / limited restrictions',
      'Support strict regulation / bans'
    ]
  },
  {
    id: 'global_affairs',
    question: 'Should the U.S. play an active role in global affairs and conflicts?',
    type: 'single_choice',
    options: [
      'Yes, as a global leader',
      'Only when directly threatened',
      'No, focus domestically'
    ]
  },
  
  // Section 5: Environment & Technology
  {
    id: 'climate_change',
    question: 'Do you believe climate change is a major threat requiring government action?',
    type: 'single_choice',
    options: [
      'Yes, urgent action',
      'Moderate concern',
      'Not a priority / overblown'
    ]
  },
  {
    id: 'renewable_energy',
    question: 'How do you view investment in renewable energy?',
    type: 'single_choice',
    options: [
      'Strongly support',
      'Neutral',
      'Prefer fossil fuel independence'
    ]
  },
  {
    id: 'tech_regulation',
    question: 'Should AI and tech companies be more regulated by government?',
    type: 'single_choice',
    options: [
      'Yes, strictly',
      'Balanced regulation',
      'No, minimal interference'
    ]
  },
  
  // Section 6: Meta-Preferences
  {
    id: 'news_source',
    question: 'How do you primarily get your news?',
    type: 'single_choice',
    options: [
      'Social media',
      'TV networks',
      'Independent / alternative outlets',
      'Academic / data-based sources'
    ]
  },
  {
    id: 'media_trust',
    question: 'How much do you trust mainstream media?',
    type: 'scale',
    scaleRange: [1, 10],
    scaleLabels: ['No trust', 'Complete trust']
  },
  {
    id: 'voting_preference',
    question: 'Would you rather vote for:',
    type: 'single_choice',
    options: [
      'The most experienced candidate',
      'The most aligned candidate',
      'The most independent-minded candidate'
    ]
  }
];

const onboardingSections = [
  { title: 'Core Identity', startIndex: 0, endIndex: 2 },
  { title: 'Social Issues', startIndex: 3, endIndex: 5 },
  { title: 'Economic Policy', startIndex: 6, endIndex: 8 },
  { title: 'Security & Governance', startIndex: 9, endIndex: 11 },
  { title: 'Environment & Technology', startIndex: 12, endIndex: 14 },
  { title: 'Meta-Preferences', startIndex: 15, endIndex: 17 }
];

// Mock candidate data
const mockCandidates = {
  "nicole-patterson": {
    id: "nicole-patterson",
    name: "Nicole Patterson",
    position: "Mayor",
    level: "local",
    party: "Democratic",
    headshot: require('./headshots/headshot1.png'),
    website: "nicolepatterson.com",
    email: "info@nicolepatterson.com",
    phone: "(555) 123-4567",
    bio: "I am dedicated to improving our community through transparent and accountable leadership. With over a decade of experience in public service, I have worked tirelessly to ensure that our community thrives for all its residents. My focus is on sustainable economic growth, accessible healthcare, and quality education for every child.",
    issues: [
      { name: "Healthcare", alignment: 74, stance: "Pro" },
      { name: "Economy", alignment: 92, stance: "Pro" },
      { name: "Education", alignment: 53, stance: "Neutral" },
      { name: "Climate", alignment: 82, stance: "Pro" },
      { name: "Immigration", alignment: 22, stance: "Against" },
      { name: "Guns", alignment: 40, stance: "Against" },
      { name: "Security", alignment: 67, stance: "Pro" }
    ],
    evidence: [
      "Policy Plan for Affordable Healthcare",
      "Press Release on Economic Development",
      "Speech on Climate Action"
    ]
  },
  "alexandra-rodriguez": {
    id: "alexandra-rodriguez",
    name: "Alexandra Rodriguez",
    position: "City Council",
    level: "local",
    party: "Progressive",
    headshot: require('./headshots/headshot2.png'),
    website: "alexandrarodriguez.com",
    email: "info@alexandrarodriguez.com",
    phone: "(555) 234-5678",
    bio: "As a community advocate and former teacher, I bring fresh perspective to local government. My priorities include affordable housing, environmental protection, and supporting small businesses. I believe in data-driven decisions and community engagement.",
    issues: [
      { name: "Healthcare", alignment: 88, stance: "Pro" },
      { name: "Economy", alignment: 75, stance: "Pro" },
      { name: "Education", alignment: 95, stance: "Pro" },
      { name: "Climate", alignment: 90, stance: "Pro" },
      { name: "Immigration", alignment: 85, stance: "Pro" },
      { name: "Guns", alignment: 15, stance: "Against" },
      { name: "Security", alignment: 60, stance: "Pro" }
    ],
    evidence: [
      "Education Reform Proposal",
      "Climate Action Plan",
      "Affordable Housing Initiative"
    ]
  }
};



// Custom password input that bypasses iOS password detection
const CustomPasswordInput = ({ placeholder, value, onChangeText, style }) => {
  const [isSecure, setIsSecure] = useState(true);
  
  return (
    <View style={[styles.passwordContainer, style]}>
      <TextInput
        style={styles.passwordInput}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={isSecure}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="default"
        returnKeyType="done"
        blurOnSubmit={true}
      />
      <TouchableOpacity 
        style={styles.eyeButton}
        onPress={() => setIsSecure(!isSecure)}
      >
        <Ionicons 
          name={isSecure ? "eye-off" : "eye"} 
          size={20} 
          color="#9CA3AF" 
        />
      </TouchableOpacity>
    </View>
  );
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  
  // Registration form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // User state
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  
  // Onboarding state
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [onboardingResponses, setOnboardingResponses] = useState({});

  // Profile dropdown state
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Active tab state
  const [activeTab, setActiveTab] = useState('Home');
  
  // Profile navigation state
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  
  // Profile navigation functions
  const handleViewProfile = (candidateId) => {
    const candidate = mockCandidates[candidateId];
    if (candidate) {
      setSelectedCandidate(candidate);
      setShowProfile(true);
    }
  };

  const handleBackToHome = () => {
    setShowProfile(false);
    setSelectedCandidate(null);
  };

  // Onboarding functions
  const handleOnboardingResponse = (questionId, response) => {
    setOnboardingResponses(prev => ({
      ...prev,
      [questionId]: response
    }));
  };

  const handleNextOnboardingStep = () => {
    if (onboardingStep < onboardingQuestions.length - 1) {
      setOnboardingStep(onboardingStep + 1);
    } else {
      // Complete onboarding
      completeOnboarding();
    }
  };

  const handlePreviousOnboardingStep = () => {
    if (onboardingStep > 0) {
      setOnboardingStep(onboardingStep - 1);
    }
  };

  const completeOnboarding = async () => {
    try {
      console.log('Completing onboarding with responses:', onboardingResponses);
      
      // Send onboarding data to backend
      const response = await fetch(`${API_BASE_URL}/api/onboarding`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(onboardingResponses)
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Onboarding completed successfully:', data);
        
        // Update user state with new data
        setUser(data.user);
        
        // Hide onboarding and show dashboard
        setShowOnboarding(false);
        setCurrentScreen('dashboard');
        
        Alert.alert('Success', 'Onboarding completed successfully!');
      } else {
        console.error('Onboarding failed:', data);
        Alert.alert('Error', data.message || 'Failed to complete onboarding. Please try again.');
      }
    } catch (error) {
      console.error('Error completing onboarding:', error);
      Alert.alert('Error', 'Network error. Please check your connection and try again.');
    }
  };

  const startOnboarding = () => {
    console.log('Starting onboarding flow...');
    setShowOnboarding(true);
    setOnboardingStep(0);
    setOnboardingResponses({});
    console.log('Onboarding state set to true');
  };

  const renderOnboardingScreen = () => {
    const currentQuestion = onboardingQuestions[onboardingStep];
    const currentSection = onboardingSections.find(section => 
      onboardingStep >= section.startIndex && onboardingStep <= section.endIndex
    );
    const progress = ((onboardingStep + 1) / onboardingQuestions.length) * 100;

    console.log('Rendering onboarding screen:', {
      step: onboardingStep,
      question: currentQuestion?.question,
      section: currentSection?.title
    });

    return (
      <View style={styles.onboardingContainer}>
        {/* Header */}
        <View style={styles.onboardingHeader}>
          <View style={styles.onboardingProgressContainer}>
            <View style={styles.onboardingProgressBar}>
              <View style={[styles.onboardingProgressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.onboardingProgressText}>
              {onboardingStep + 1} of {onboardingQuestions.length}
            </Text>
          </View>
          <Text style={styles.onboardingSectionTitle}>{currentSection?.title}</Text>
        </View>

        {/* Question */}
        <View style={styles.onboardingContent}>
          <Text style={styles.onboardingQuestion}>{currentQuestion.question}</Text>
          
          {currentQuestion.type === 'single_choice' && (
            <View style={styles.onboardingOptions}>
              {currentQuestion.options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.onboardingOption,
                    onboardingResponses[currentQuestion.id] === option && styles.onboardingOptionSelected
                  ]}
                  onPress={() => handleOnboardingResponse(currentQuestion.id, option)}
                >
                  <Text style={[
                    styles.onboardingOptionText,
                    onboardingResponses[currentQuestion.id] === option && styles.onboardingOptionTextSelected
                  ]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {currentQuestion.type === 'scale' && (
            <View style={styles.onboardingScale}>
              <View style={styles.onboardingScaleLabels}>
                <Text style={styles.onboardingScaleLabel}>{currentQuestion.scaleLabels[0]}</Text>
                <Text style={styles.onboardingScaleLabel}>{currentQuestion.scaleLabels[1]}</Text>
              </View>
              <View style={styles.onboardingScaleContainer}>
                {Array.from({ length: currentQuestion.scaleRange[1] - currentQuestion.scaleRange[0] + 1 }, (_, i) => {
                  const value = i + currentQuestion.scaleRange[0];
                  return (
                    <TouchableOpacity
                      key={value}
                      style={[
                        styles.onboardingScaleButton,
                        onboardingResponses[currentQuestion.id] === value && styles.onboardingScaleButtonSelected
                      ]}
                      onPress={() => handleOnboardingResponse(currentQuestion.id, value)}
                    >
                      <Text style={[
                        styles.onboardingScaleButtonText,
                        onboardingResponses[currentQuestion.id] === value && styles.onboardingScaleButtonTextSelected
                      ]}>
                        {value}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
        </View>

        {/* Navigation */}
        <View style={styles.onboardingNavigation}>
          {onboardingStep > 0 && (
            <TouchableOpacity 
              style={styles.onboardingBackButton}
              onPress={handlePreviousOnboardingStep}
            >
              <Ionicons name="arrow-back" size={20} color="#9CA3AF" />
              <Text style={styles.onboardingBackText}>Back</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity 
            style={[
              styles.onboardingNextButton,
              !onboardingResponses[currentQuestion.id] && styles.onboardingNextButtonDisabled
            ]}
            onPress={handleNextOnboardingStep}
            disabled={!onboardingResponses[currentQuestion.id]}
          >
            <Text style={[
              styles.onboardingNextText,
              !onboardingResponses[currentQuestion.id] && styles.onboardingNextTextDisabled
            ]}>
              {onboardingStep === onboardingQuestions.length - 1 ? 'Complete' : 'Next'}
            </Text>
            <Ionicons 
              name="arrow-forward" 
              size={20} 
              color={onboardingResponses[currentQuestion.id] ? "#FFFFFF" : "#6B7280"} 
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  
  const renderCandidateProfile = () => (
    <ScrollView style={styles.profileContainer} showsVerticalScrollIndicator={false}>
      {/* Header with Back Button */}
      <View style={styles.profileHeader}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackToHome}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.profileHeaderTitle}>Candidate Profile</Text>
        <View style={styles.profileHeaderSpacer} />
      </View>

      {/* Candidate Info Section */}
      <View style={styles.candidateInfoSection}>
        <View style={styles.candidatePhotoContainer}>
          <Image 
            source={selectedCandidate.headshot} 
            style={styles.candidatePhoto}
            resizeMode="cover"
          />
        </View>
        
        <View style={styles.candidateDetails}>
          <Text style={styles.candidateName}>{selectedCandidate.name}</Text>
          <Text style={styles.candidatePosition}>{selectedCandidate.position}</Text>
          <Text style={styles.candidateParty}>{selectedCandidate.party}</Text>
          
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <Ionicons name="globe" size={16} color="#9CA3AF" />
              <Text style={styles.contactText} numberOfLines={1} ellipsizeMode="tail">{selectedCandidate.website}</Text>
            </View>
            <View style={styles.contactItem}>
              <Ionicons name="mail" size={16} color="#9CA3AF" />
              <Text style={styles.contactText} numberOfLines={1} ellipsizeMode="tail">{selectedCandidate.email}</Text>
            </View>
            <View style={styles.contactItem}>
              <Ionicons name="call" size={16} color="#9CA3AF" />
              <Text style={styles.contactText}>{selectedCandidate.phone}</Text>
            </View>
          </View>
          
          <View style={styles.socialMedia}>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-twitter" size={20} color="#1DA1F2" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-facebook" size={20} color="#1877F2" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="business" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* About Me Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bioText}>{selectedCandidate.bio}</Text>
      </View>

      {/* Issue Ratings Section */}
      <View style={styles.section}>
        <View style={styles.issueHeader}>
          <Text style={styles.sectionTitle}>Issue Ratings</Text>
          <TouchableOpacity>
            <Text style={styles.alignmentText}>Alignment &gt;</Text>
          </TouchableOpacity>
        </View>
        
        {selectedCandidate.issues.map((issue, index) => (
          <View key={index} style={styles.profileIssueItem}>
            <Text style={styles.profileIssueName}>{issue.name}</Text>
            <View style={styles.issueProgressContainer}>
              <View style={styles.issueProgressBar}>
                <View 
                  style={[
                    styles.issueProgressFill, 
                    { 
                      width: `${issue.alignment}%`,
                      backgroundColor: issue.stance === 'Pro' ? '#10B981' : 
                                      issue.stance === 'Against' ? '#EF4444' : '#9CA3AF'
                    }
                  ]} 
                />
              </View>
              <Text style={styles.issuePercentage}>{issue.alignment}%</Text>
              <View style={[
                styles.stanceBadge,
                { backgroundColor: issue.stance === 'Pro' ? '#10B981' : 
                                issue.stance === 'Against' ? '#EF4444' : '#9CA3AF' }
              ]}>
                <Text style={styles.stanceText}>{issue.stance}</Text>
              </View>
            </View>
          </View>
        ))}
        
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Compare</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Evidence Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Evidence</Text>
        {selectedCandidate.evidence.map((item, index) => (
          <TouchableOpacity key={index} style={styles.evidenceItem}>
            <View style={styles.evidenceBullet} />
            <Text style={styles.evidenceText}>{item}</Text>
            <Text style={styles.evidenceLink}>{selectedCandidate.website}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );



  const handleLogin = async () => {
    try {
      console.log('Attempting login to:', `${API_BASE_URL}/api/auth/login`);
      console.log('API_BASE_URL:', API_BASE_URL);
      console.log('Constants.expoConfig?.hostUri:', Constants.expoConfig?.hostUri);
      
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        setToken(data.token);
        
        // Check if user has completed onboarding
        // For now, default to onboarding if field doesn't exist
        // TODO: Remove this bypass once backend is ready
        const shouldShowOnboarding = data.user.onboardingCompleted !== true;
        
        if (shouldShowOnboarding) {
          console.log('Starting onboarding - onboardingCompleted:', data.user.onboardingCompleted);
          startOnboarding();
        } else {
          setCurrentScreen('dashboard');
        }
      } else {
        Alert.alert('Error', data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', `Network error: ${error.message}. Please check your connection.`);
    }
  };

  const handleRegister = async () => {
    if (regPassword !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (!agreeToTerms) {
      Alert.alert('Error', 'Please agree to the terms and conditions');
      return;
    }

    try {
      console.log('Attempting registration to:', `${API_BASE_URL}/api/auth/register`);
      console.log('API_BASE_URL:', API_BASE_URL);
      console.log('Constants.expoConfig?.hostUri:', Constants.expoConfig?.hostUri);
      
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email: regEmail,
          password: regPassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        setToken(data.token);
        
        // New users always go through onboarding
        startOnboarding();
        Alert.alert('Success', 'Registration successful!');
      } else {
        Alert.alert('Error', data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', `Network error: ${error.message}. Please check your connection.`);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    setCurrentScreen('login');
    setShowProfileDropdown(false);
    // Clear form data
    setEmail('');
    setPassword('');
    setFirstName('');
    setLastName('');
    setRegEmail('');
    setRegPassword('');
    setConfirmPassword('');
  };

  const handleProfileOption = (option) => {
    setShowProfileDropdown(false);
    switch (option) {
      case 'Change Profile Picture':
        Alert.alert('Coming Soon', 'Profile picture change feature will be available soon!');
        break;
      case 'Account Settings':
        Alert.alert('Coming Soon', 'Account settings will be available soon!');
        break;
      case 'Logout':
        handleLogout();
        break;
    }
  };

  const renderLoginScreen = () => (
    <ScrollView 
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image 
          source={require('./assets/polify.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Welcome Text */}
      <Text style={styles.welcomeText}>Welcome back</Text>
      <Text style={styles.subtitleText}>
        Please enter your details to sign in
      </Text>

      {/* Social Login Icons */}
      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Image 
            source={require('./assets/google_icon.png')} 
            style={styles.socialIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.socialButton}>
          <Image 
            source={require('./assets/facebook_icon.png')} 
            style={styles.socialIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.socialButton}>
          <Image 
            source={require('./assets/face_id.png')} 
            style={styles.socialIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* OR Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Email Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Your Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Your Email Address"
          placeholderTextColor="#9CA3AF"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      {/* Password Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Password</Text>
        <CustomPasswordInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
        />
      </View>

      {/* Remember Me & Forgot Password */}
      <View style={styles.optionsContainer}>
        <TouchableOpacity 
          style={styles.rememberContainer}
          onPress={() => setRememberMe(!rememberMe)}
        >
          <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
            {rememberMe && (
              <Ionicons name="checkmark" size={12} color="white" />
            )}
          </View>
          <Text style={styles.rememberText}>Remember me</Text>
        </TouchableOpacity>
        
        <TouchableOpacity>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>
      </View>

      {/* Sign In Button */}
      <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
        <Text style={styles.signInText}>Sign in</Text>
      </TouchableOpacity>

      {/* Sign Up Link */}
      <View style={styles.signUpContainer}>
        <Text style={styles.signUpText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => setCurrentScreen('register')}>
          <Text style={styles.signUpLink}>Sign up</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );

  const renderRegisterScreen = () => (
    <ScrollView 
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image 
          source={require('./assets/polify.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Welcome Text */}
      <Text style={styles.welcomeText}>Create your account</Text>
      <Text style={styles.subtitleText}>
        Join Polify and start your journey
      </Text>

      {/* Social Login Icons */}
      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Image 
            source={require('./assets/google_icon.png')} 
            style={styles.socialIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.socialButton}>
          <Image 
            source={require('./assets/facebook_icon.png')} 
            style={styles.socialIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.socialButton}>
          <Image 
            source={require('./assets/face_id.png')} 
            style={styles.socialIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* OR Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Name Inputs */}
      <View style={styles.nameContainer}>
        <View style={styles.nameInputContainer}>
          <Text style={styles.inputLabel}>First Name</Text>
          <TextInput
            style={styles.nameInput}
            placeholder="First Name"
            placeholderTextColor="#9CA3AF"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
            autoCorrect={false}
          />
        </View>
        
        <View style={styles.nameInputContainer}>
          <Text style={styles.inputLabel}>Last Name</Text>
          <TextInput
            style={styles.nameInput}
            placeholder="Last Name"
            placeholderTextColor="#9CA3AF"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
            autoCorrect={false}
          />
        </View>
      </View>

      {/* Email Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          placeholderTextColor="#9CA3AF"
          value={regEmail}
          onChangeText={setRegEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      {/* Password Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Password</Text>
        <CustomPasswordInput
          placeholder="Password"
          value={regPassword}
          onChangeText={setRegPassword}
        />
      </View>

      {/* Confirm Password Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Confirm Password</Text>
        <CustomPasswordInput
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
      </View>

      {/* Terms and Conditions */}
      <View style={styles.termsContainer}>
        <TouchableOpacity 
          style={styles.termsCheckboxContainer}
          onPress={() => setAgreeToTerms(!agreeToTerms)}
        >
          <View style={[styles.checkbox, agreeToTerms && styles.checkboxChecked]}>
            {agreeToTerms && (
              <Ionicons name="checkmark" size={12} color="white" />
            )}
          </View>
          <Text style={styles.termsText}>
            I agree to the{' '}
            <Text style={styles.termsLink}>Terms of Service</Text>
            {' '}and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </TouchableOpacity>
      </View>

      {/* Sign Up Button */}
      <TouchableOpacity style={styles.signUpButton} onPress={handleRegister}>
        <Text style={styles.signUpButtonText}>Create Account</Text>
      </TouchableOpacity>

      {/* Sign In Link */}
      <View style={styles.signInContainer}>
        <Text style={styles.signInLinkText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => setCurrentScreen('login')}>
          <Text style={styles.signInLink}>Sign in</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  const renderLocalRaces = () => (
    <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.localHeader}>
        <Text style={styles.localTitle}>Local Races</Text>
        <View style={styles.electionStats}>
          <Text style={styles.statText}>15 Candidates • Top Match: 92%</Text>
          <Text style={styles.statText}>Next Election: November 5, 2024</Text>
        </View>
      </View>

      {/* Candidates List */}
      <View style={styles.candidatesSection}>
        <Text style={styles.sectionTitle}>Mayoral Candidates</Text>
        <View style={styles.candidatesList}>
          {/* Nicole Patterson */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot1.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Nicole Patterson</Text>
              <Text style={styles.localCandidatePosition}>Mayor</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>92%</Text>
                  <TouchableOpacity style={styles.viewProfileButton} onPress={() => handleViewProfile('nicole-patterson')}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Daniel Harris */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot2.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Daniel Harris</Text>
              <Text style={styles.localCandidatePosition}>Mayor</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>87%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Victoria Moore */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot3.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Victoria Moore</Text>
              <Text style={styles.localCandidatePosition}>Mayor</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>81%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* James Scott */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot4.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>James Scott</Text>
              <Text style={styles.localCandidatePosition}>Mayor</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>76%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Issues Breakdown */}
      <View style={styles.issuesSection}>
        <TouchableOpacity style={styles.issuesHeader}>
          <Text style={styles.sectionTitle}>Issues Breakdown</Text>
          <Ionicons name="chevron-down" size={16} color="#9CA3AF" />
        </TouchableOpacity>
        <View style={styles.issuesList}>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Public Safety</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '85%' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Housing & Development</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '72%' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Transportation</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '68%' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Education</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '91%' }]} />
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );


  const renderStateRaces = () => (
    <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.localHeader}>
        <Text style={styles.localTitle}>State Races</Text>
        <View style={styles.electionStats}>
          <Text style={styles.statText}>24 Candidates • Top Match: 89%</Text>
          <Text style={styles.statText}>Next Election: November 5, 2024</Text>
        </View>
      </View>

      {/* Governor Candidates */}
      <View style={styles.candidatesSection}>
        <Text style={styles.sectionTitle}>Gubernatorial Candidates</Text>
        <View style={styles.candidatesList}>
          {/* Sarah Thompson */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot5.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Sarah Thompson</Text>
              <Text style={styles.localCandidatePosition}>Governor</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>89%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Michael Rodriguez */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot1.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Michael Rodriguez</Text>
              <Text style={styles.localCandidatePosition}>Governor</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>84%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Jennifer Lee */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot2.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Jennifer Lee</Text>
              <Text style={styles.localCandidatePosition}>Governor</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>79%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Lieutenant Governor Candidates */}
      <View style={styles.candidatesSection}>
        <Text style={styles.sectionTitle}>Lieutenant Governor Candidates</Text>
        <View style={styles.candidatesList}>
          {/* Robert Chen */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot3.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Robert Chen</Text>
              <Text style={styles.localCandidatePosition}>Lt. Governor</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>86%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Amanda Foster */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot4.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Amanda Foster</Text>
              <Text style={styles.localCandidatePosition}>Lt. Governor</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>82%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* State Issues Breakdown */}
      <View style={styles.issuesSection}>
        <TouchableOpacity style={styles.issuesHeader}>
          <Text style={styles.sectionTitle}>State Issues Breakdown</Text>
          <Ionicons name="chevron-down" size={16} color="#9CA3AF" />
        </TouchableOpacity>
        <View style={styles.issuesList}>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>State Budget & Taxes</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '88%', backgroundColor: '#F59E0B' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Education Funding</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '92%', backgroundColor: '#3B82F6' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Healthcare Policy</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '79%', backgroundColor: '#10B981' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Infrastructure</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '85%', backgroundColor: '#EF4444' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Criminal Justice Reform</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '74%', backgroundColor: '#8B5CF6' }]} />
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );


  const renderNationalRaces = () => (
    <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.localHeader}>
        <Text style={styles.localTitle}>National Races</Text>
        <View style={styles.electionStats}>
          <Text style={styles.statText}>18 Candidates • Top Match: 91%</Text>
          <Text style={styles.statText}>Next Election: November 5, 2024</Text>
        </View>
      </View>

      {/* Presidential Candidates */}
      <View style={styles.candidatesSection}>
        <Text style={styles.sectionTitle}>Presidential Candidates</Text>
        <View style={styles.candidatesList}>
          {/* David Martinez */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot5.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>David Martinez</Text>
              <Text style={styles.localCandidatePosition}>President</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>91%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Elizabeth Johnson */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot1.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Elizabeth Johnson</Text>
              <Text style={styles.localCandidatePosition}>President</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>87%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Marcus Williams */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot2.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Marcus Williams</Text>
              <Text style={styles.localCandidatePosition}>President</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>83%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Senate Candidates */}
      <View style={styles.candidatesSection}>
        <Text style={styles.sectionTitle}>Senate Candidates</Text>
        <View style={styles.candidatesList}>
          {/* Lisa Chen */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot3.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Lisa Chen</Text>
              <Text style={styles.localCandidatePosition}>Senator</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>89%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* James Wilson */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot4.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>James Wilson</Text>
              <Text style={styles.localCandidatePosition}>Senator</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>86%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* House Candidates */}
      <View style={styles.candidatesSection}>
        <Text style={styles.sectionTitle}>House of Representatives</Text>
        <View style={styles.candidatesList}>
          {/* Rachel Kim */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot5.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Rachel Kim</Text>
              <Text style={styles.localCandidatePosition}>Representative</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>88%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Thomas Anderson */}
          <View style={styles.candidateCard}>
            <View style={styles.candidateAvatar}>
              <Image 
                source={require('./headshots/headshot1.png')} 
                style={styles.candidateHeadshot}
                resizeMode="cover"
              />
            </View>
            <View style={styles.candidateInfo}>
              <Text style={styles.localCandidateName}>Thomas Anderson</Text>
              <Text style={styles.localCandidatePosition}>Representative</Text>
            </View>
            <View style={styles.candidateMatch}>
              <Text style={styles.matchPercentage}>85%</Text>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* National Issues Breakdown */}
      <View style={styles.issuesSection}>
        <TouchableOpacity style={styles.issuesHeader}>
          <Text style={styles.sectionTitle}>National Issues Breakdown</Text>
          <Ionicons name="chevron-down" size={16} color="#9CA3AF" />
        </TouchableOpacity>
        <View style={styles.issuesList}>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Climate Change</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '94%', backgroundColor: '#10B981' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Healthcare Reform</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '87%', backgroundColor: '#3B82F6' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Economic Policy</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '82%', backgroundColor: '#F59E0B' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Foreign Policy</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '79%', backgroundColor: '#EF4444' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Immigration Reform</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '85%', backgroundColor: '#8B5CF6' }]} />
            </View>
          </View>
          <View style={styles.issueItem}>
            <Text style={styles.issueName}>Social Security & Medicare</Text>
            <View style={styles.issueProgress}>
              <View style={[styles.progressBar, { width: '91%', backgroundColor: '#06B6D4' }]} />
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderDashboard = () => (
    <View style={styles.dashboardContainer}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image 
            source={require('./assets/polify_whitetrans.png')} 
            style={styles.headerLogo}
            resizeMode="contain"
          />
        </View>
        
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={16} color="#9CA3AF" />
          <Text style={styles.searchPlaceholder}>Search candidates, issues, races</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => setShowProfileDropdown(!showProfileDropdown)}
        >
          <Ionicons name="person-circle" size={24} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      {/* Profile Dropdown Modal */}
      <Modal
        visible={showProfileDropdown}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowProfileDropdown(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowProfileDropdown(false)}
        >
          <View style={styles.dropdownContainer}>
            <TouchableOpacity 
              style={styles.dropdownItem}
              onPress={() => handleProfileOption('Change Profile Picture')}
            >
              <Ionicons name="camera" size={16} color="#9CA3AF" />
              <Text style={styles.dropdownText}>Change Profile Picture</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.dropdownItem}
              onPress={() => handleProfileOption('Account Settings')}
            >
              <Ionicons name="settings" size={16} color="#9CA3AF" />
              <Text style={styles.dropdownText}>Account Settings</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.dropdownItem}
              onPress={() => handleProfileOption('Logout')}
            >
              <Ionicons name="log-out" size={16} color="#EF4444" />
              <Text style={[styles.dropdownText, styles.logoutText]}>Logout</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <View style={styles.dashboardContent}>
        {/* Sidebar */}
        <View style={styles.sidebar}>
          <View style={styles.navSection}>
            <TouchableOpacity 
              style={[styles.navItem, activeTab === 'Home' && styles.activeNavItem]} 
              onPress={() => setActiveTab('Home')}
            >
              <Text style={[styles.navText, activeTab === 'Home' && styles.activeNavText]}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.navItem, activeTab === 'Local' && styles.activeNavItem]} 
              onPress={() => setActiveTab('Local')}
            >
              <Text style={[styles.navText, activeTab === 'Local' && styles.activeNavText]}>Local</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.navItem, activeTab === 'State' && styles.activeNavItem]} 
              onPress={() => setActiveTab('State')}
            >
              <Text style={[styles.navText, activeTab === 'State' && styles.activeNavText]}>State</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.navItem, activeTab === 'National' && styles.activeNavItem]} 
              onPress={() => setActiveTab('National')}
            >
              <Text style={[styles.navText, activeTab === 'National' && styles.activeNavText]}>National</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <Text style={styles.navText}>Saved</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.navSection}>
            <TouchableOpacity style={styles.navItem}>
                      <Text style={styles.localCandidateName}>Alexandra Rodriguez</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
                      <Text style={styles.localCandidateName}>Marcus Thompson</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
                      <Text style={styles.localCandidateName}>Sarah Kim</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Main Content */}
        {activeTab === 'Home' && (
          <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={false}>
            {/* My Matches Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>My Matches</Text>
              <View style={styles.matchesContainer}>
                <View style={styles.candidateCard}>
                  <View style={styles.candidateInfo}>
                    <Image 
                      source={require('./headshots/headshot2.png')} 
                      style={styles.candidateHeadshot}
                      resizeMode="cover"
                    />
                    <View style={styles.savedCandidateDetails}>
                      <Text style={styles.savedCandidateName}>Alexandra Rodriguez</Text>
                      <Text style={styles.matchPercentage}>92%</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.viewProfileButton}>
                    <Text style={styles.viewProfileText}>View</Text>
                  </TouchableOpacity>
                </View>
                
                <View style={styles.candidateCard}>
                  <View style={styles.candidateInfo}>
                    <Image 
                      source={require('./headshots/headshot3.png')} 
                      style={styles.candidateHeadshot}
                      resizeMode="cover"
                    />
                    <View style={styles.savedCandidateDetails}>
                      <Text style={styles.savedCandidateName}>Marcus Thompson</Text>
                      <Text style={styles.matchPercentage}>87%</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.viewProfileButton}>
                    <Text style={styles.viewProfileText}>View</Text>
                  </TouchableOpacity>
                </View>
                
                <View style={styles.candidateCard}>
                  <View style={styles.candidateInfo}>
                    <Image 
                      source={require('./headshots/headshot4.png')} 
                      style={styles.candidateHeadshot}
                      resizeMode="cover"
                    />
                    <View style={styles.savedCandidateDetails}>
                      <Text style={styles.savedCandidateName}>Sarah Kim</Text>
                      <Text style={styles.matchPercentage}>78%</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.viewProfileButton}>
                    <Text style={styles.viewProfileText}>View</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Issues Overview Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Issues Overview</Text>
              <View style={styles.issuesContainer}>
                <View style={styles.issueCard}>
                  <Text style={styles.issueName}>Healthcare</Text>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: '75%' }]} />
                  </View>
                </View>
                
                <View style={styles.issueCard}>
                  <Text style={styles.issueName}>Economy</Text>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: '65%' }]} />
                  </View>
                </View>
                
                <View style={styles.issueCard}>
                  <Text style={styles.issueName}>Climate</Text>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: '45%' }]} />
                  </View>
                </View>
              </View>
            </View>

            {/* Live Updates Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Live Updates</Text>
              <View style={styles.updatesContainer}>
                <View style={styles.updateItem}>
                  <Text style={styles.updateText}>Candidate D shifted stance on Climate Bill — 3d ago</Text>
                </View>
                <View style={styles.updateItem}>
                  <Text style={styles.updateText}>Candidate F launched campaign ad on healthcare — 3d ago</Text>
                </View>
                <View style={styles.updateItem}>
                  <Text style={styles.updateText}>Candidate F announced tax reform plan — 5d ago</Text>
                </View>
              </View>
            </View>
          </ScrollView>
        )}

        {activeTab === 'Local' && renderLocalRaces()}

        {activeTab === 'State' && renderStateRaces()}

        {activeTab === 'National' && renderNationalRaces()}

      </View>
    </View>
  );

  // Show profile if selected
  if (showProfile && selectedCandidate) {
    return (
      <View style={styles.container}>
        {renderCandidateProfile()}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        {showOnboarding && renderOnboardingScreen()}
        {!showOnboarding && currentScreen === 'login' && renderLoginScreen()}
        {!showOnboarding && currentScreen === 'register' && renderRegisterScreen()}
        {!showOnboarding && currentScreen === 'dashboard' && renderDashboard()}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 0,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 24,
  },
  logo: {
    width: 180,
    height: 180,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 24,
  },
  subtitleText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
    paddingHorizontal: 24,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
    gap: 16,
    paddingHorizontal: 24,
  },
  socialButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  socialIcon: {
    width: 28,
    height: 28,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  nameContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    paddingHorizontal: 24,
    gap: 12,
  },
  nameInputContainer: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 24,
    paddingHorizontal: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  nameInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111827',
    backgroundColor: 'white',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111827',
    backgroundColor: 'white',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    backgroundColor: 'white',
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111827',
  },
  eyeButton: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 24,
  },
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  rememberText: {
    fontSize: 14,
    color: '#374151',
  },
  forgotText: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  signInButton: {
    backgroundColor: '#374151',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
    marginHorizontal: 24,
  },
  signInText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  signUpText: {
    fontSize: 14,
    color: '#6B7280',
  },
  signUpLink: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '600',
  },
  termsContainer: {
    marginBottom: 32,
    paddingHorizontal: 24,
  },
  termsCheckboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  termsText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    flex: 1,
  },
  termsLink: {
    color: '#3B82F6',
    fontWeight: '500',
  },
  signUpButton: {
    backgroundColor: '#374151',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
    marginHorizontal: 24,
  },
  signUpButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  signInLinkText: {
    fontSize: 14,
    color: '#6B7280',
  },
  signInLink: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '600',
  },
  // Dashboard styles - optimized for mobile
  dashboardContainer: {
    flex: 1,
    backgroundColor: '#1F2937',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    paddingTop: 60,
    backgroundColor: '#1F2937',
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogo: {
    width: 32,
    height: 32,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 8,
  },
  searchPlaceholder: {
    color: '#9CA3AF',
    fontSize: 12,
    marginLeft: 6,
  },
  profileButton: {
    padding: 2,
  },
  // Profile dropdown styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 100,
    paddingRight: 12,
  },
  dropdownContainer: {
    backgroundColor: '#374151',
    borderRadius: 8,
    paddingVertical: 8,
    minWidth: 180,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dropdownText: {
    color: '#D1D5DB',
    fontSize: 14,
    marginLeft: 12,
  },
  logoutText: {
    color: '#EF4444',
  },
  dashboardContent: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 120,
    backgroundColor: '#1F2937',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRightWidth: 1,
    borderRightColor: '#374151',
  },
  navSection: {
    marginBottom: 20,
  },
  navSectionTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9CA3AF',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  navItem: {
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 2,
  },
  activeNavItem: {
    backgroundColor: '#374151',
  },
  navText: {
    fontSize: 12,
    color: '#D1D5DB',
  },
  activeNavText: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#1F2937',
    padding: 12,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
    letterSpacing: 0.3,
  },
  matchesContainer: {
    gap: 8,
  },
  candidateCard: {
    backgroundColor: '#374151',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  candidateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  savedCandidateDetails: {
    marginLeft: 8,
  },
  savedCandidateName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  matchPercentage: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
  },
  viewProfileButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  viewProfileText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '500',
  },
  issuesContainer: {
    gap: 8,
  },
  issueCard: {
    backgroundColor: '#374151',
    borderRadius: 8,
    padding: 12,
  },
  issueName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#4B5563',
    borderRadius: 3,
    overflow: 'hidden',
  },
  // Profile page styles
  profileContainer: {
    flex: 1,
    backgroundColor: '#1F2937',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 60,
    backgroundColor: '#1F2937',
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    padding: 8,
  },
  profileHeaderTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  profileHeaderSpacer: {
    width: 52,
  },
  candidateInfoSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: '#374151',
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  candidatePhotoContainer: {
    marginRight: 16,
  },
  candidatePhoto: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#6B7280',
  },
  candidateDetails: {
    flex: 1,
    paddingRight: 8,
  },
  candidateName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  candidatePosition: {
    fontSize: 16,
    color: '#9CA3AF',
    marginBottom: 2,
  },
  candidateParty: {
    fontSize: 14,
    color: '#3B82F6',
    marginBottom: 12,
  },
  contactInfo: {
    marginBottom: 16,
    marginTop: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    paddingVertical: 2,
  },
  contactText: {
    fontSize: 13,
    color: '#D1D5DB',
    marginLeft: 8,
    flex: 1,
    flexWrap: 'wrap',
  },
  socialMedia: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  bioText: {
    fontSize: 15,
    color: '#D1D5DB',
    lineHeight: 22,
    marginTop: 8,
  },
  issueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  alignmentText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  issueProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  issueProgressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#4B5563',
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: 8,
  },
  issueProgressFill: {
    height: '100%',
    borderRadius: 4,
  },
  issuePercentage: {
    fontSize: 12,
    color: '#FFFFFF',
    minWidth: 40,
    textAlign: 'right',
    fontWeight: '600',
  },
  stanceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    minWidth: 60,
    alignItems: 'center',
    marginLeft: 4,
  },
  stanceText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  // Profile page specific issue item styles
  profileIssueItem: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  profileIssueName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#374151',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  evidenceItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  evidenceBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#9CA3AF',
    marginTop: 6,
    marginRight: 12,
  },
  evidenceText: {
    flex: 1,
    fontSize: 14,
    color: '#3B82F6',
    marginBottom: 2,
  },
  evidenceLink: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 3,
  },
  updatesContainer: {
    gap: 8,
  },
  updateItem: {
    backgroundColor: '#374151',
    borderRadius: 8,
    padding: 12,
  },
  updateText: {
    fontSize: 12,
    color: '#D1D5DB',
    lineHeight: 16,
  },
  // Local Races specific styles
  localHeader: {
    marginBottom: 24,
  },
  localTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  electionStats: {
    flexDirection: 'column',
  },
  statText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  candidatesSection: {
    marginBottom: 24,
  },
  candidatesList: {
    gap: 12,
  },
  candidateCard: {
    backgroundColor: '#374151',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  candidateAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4B5563',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  candidateHeadshot: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  candidateInfo: {
    flex: 1,
    flexDirection: 'column',
  },
  localCandidateName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  localCandidatePosition: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  candidateMatch: {
    alignItems: 'flex-end',
  },
  matchPercentage: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10B981',
    marginBottom: 4,
  },
  viewProfileButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  viewProfileText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '500',
  },
  issuesSection: {
    marginBottom: 24,
  },
  issuesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  issuesList: {
    gap: 8,
  },
  issueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#374151',
    borderRadius: 8,
    padding: 12,
  },
  issueProgress: {
    width: 80,
    height: 6,
    backgroundColor: '#4B5563',
    borderRadius: 3,
    overflow: 'hidden',
  },
  
  // Onboarding styles
  onboardingContainer: {
    flex: 1,
    backgroundColor: '#1F2937',
    paddingTop: 60,
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  onboardingHeader: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  onboardingProgressContainer: {
    marginBottom: 16,
  },
  onboardingProgressBar: {
    height: 4,
    backgroundColor: '#374151',
    borderRadius: 2,
    marginBottom: 8,
  },
  onboardingProgressFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 2,
  },
  onboardingProgressText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  onboardingSectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  onboardingContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  onboardingQuestion: {
    fontSize: 22,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 32,
    lineHeight: 28,
    textAlign: 'center',
  },
  onboardingOptions: {
    gap: 12,
  },
  onboardingOption: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  onboardingOptionSelected: {
    backgroundColor: '#1E40AF',
    borderColor: '#3B82F6',
  },
  onboardingOptionText: {
    fontSize: 16,
    color: '#D1D5DB',
    textAlign: 'center',
    fontWeight: '500',
  },
  onboardingOptionTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  onboardingScale: {
    alignItems: 'center',
  },
  onboardingScaleLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 24,
  },
  onboardingScaleLabel: {
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  onboardingScaleContainer: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  onboardingScaleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#374151',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  onboardingScaleButtonSelected: {
    backgroundColor: '#1E40AF',
    borderColor: '#3B82F6',
  },
  onboardingScaleButtonText: {
    fontSize: 16,
    color: '#D1D5DB',
    fontWeight: '600',
  },
  onboardingScaleButtonTextSelected: {
    color: '#FFFFFF',
  },
  onboardingNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#374151',
  },
  onboardingBackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  onboardingBackText: {
    fontSize: 16,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  onboardingNextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    minWidth: 120,
    justifyContent: 'center',
  },
  onboardingNextButtonDisabled: {
    backgroundColor: '#374151',
  },
  onboardingNextText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  onboardingNextTextDisabled: {
    color: '#6B7280',
  },
});
