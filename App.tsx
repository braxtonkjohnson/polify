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
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

const API_BASE_URL = 'http://192.168.1.89:3001';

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

  const handleLogin = async () => {
    try {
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
        setCurrentScreen('dashboard');
        Alert.alert('Success', 'Login successful!');
      } else {
        Alert.alert('Error', data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Network error. Please try again.');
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
        setCurrentScreen('dashboard');
        Alert.alert('Success', 'Registration successful!');
      } else {
        Alert.alert('Error', data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', 'Network error. Please try again.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    setCurrentScreen('login');
    // Clear form data
    setEmail('');
    setPassword('');
    setFirstName('');
    setLastName('');
    setRegEmail('');
    setRegPassword('');
    setConfirmPassword('');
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
        <Text style={styles.signInText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => setCurrentScreen('login')}>
          <Text style={styles.signInLink}>Sign in</Text>
        </TouchableOpacity>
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
            source={require('./assets/polify.png')} 
            style={styles.headerLogo}
            resizeMode="contain"
          />
          <Text style={styles.headerTitle}>polify</Text>
        </View>
        
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={16} color="#9CA3AF" />
          <Text style={styles.searchPlaceholder}>Search candidates, issues, races</Text>
        </View>
        
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person-circle" size={24} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      <View style={styles.dashboardContent}>
        {/* Sidebar */}
        <View style={styles.sidebar}>
          <View style={styles.navSection}>
            <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
              <Text style={[styles.navText, styles.activeNavText]}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <Text style={styles.navText}>Local</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <Text style={styles.navText}>State</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <Text style={styles.navText}>National</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <Text style={styles.navText}>Saved</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.navSection}>
            <Text style={styles.navSectionTitle}>My Matches</Text>
            <TouchableOpacity style={styles.navItem}>
              <Text style={styles.navText}>Candidate A</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <Text style={styles.navText}>Candidate B</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <Text style={styles.navText}>Candidate C</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Main Content */}
        <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={false}>
          {/* My Matches Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>My Matches</Text>
            <View style={styles.matchesContainer}>
              <View style={styles.candidateCard}>
                <View style={styles.candidateInfo}>
                  <Ionicons name="person" size={32} color="#9CA3AF" />
                  <View style={styles.candidateDetails}>
                    <Text style={styles.candidateName}>Candidate A</Text>
                    <Text style={styles.matchPercentage}>92%</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.viewProfileButton}>
                  <Text style={styles.viewProfileText}>View</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.candidateCard}>
                <View style={styles.candidateInfo}>
                  <Ionicons name="person" size={32} color="#9CA3AF" />
                  <View style={styles.candidateDetails}>
                    <Text style={styles.candidateName}>Candidate B</Text>
                    <Text style={styles.matchPercentage}>87%</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.viewProfileButton}>
                  <Text style={styles.viewProfileText}>View</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.candidateCard}>
                <View style={styles.candidateInfo}>
                  <Ionicons name="person" size={32} color="#9CA3AF" />
                  <View style={styles.candidateDetails}>
                    <Text style={styles.candidateName}>Candidate C</Text>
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
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out" size={16} color="#EF4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        {currentScreen === 'login' && renderLoginScreen()}
        {currentScreen === 'register' && renderRegisterScreen()}
        {currentScreen === 'dashboard' && renderDashboard()}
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
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  socialIcon: {
    width: 24,
    height: 24,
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
    color: 'white',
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
  signInText: {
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
    paddingVertical: 12, // Increased from 8 to 12
    paddingTop: 60, // Increased from 50 to 60
    backgroundColor: '#1F2937',
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogo: {
    width: 24,
    height: 24,
    marginRight: 6,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    borderRadius: 8, // Increased from 6 to 8
    paddingHorizontal: 12, // Increased from 8 to 12
    paddingVertical: 10, // Increased from 6 to 10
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
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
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
  candidateDetails: {
    marginLeft: 8,
  },
  candidateName: {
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
  logoutButton: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  logoutText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 6,
  },
});
