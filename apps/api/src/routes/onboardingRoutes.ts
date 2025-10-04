import { Router } from 'express';
import { body } from 'express-validator';
import { 
  saveOnboardingData, 
  getOnboardingData, 
  updateOnboardingData 
} from '../controllers/onboardingController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

// Validation middleware for onboarding data
const onboardingValidation = [
  // Core Identity
  body('political_identity')
    .notEmpty()
    .withMessage('Political identity is required')
    .isIn(['Very Liberal', 'Liberal', 'Moderate', 'Conservative', 'Very Conservative', 'Libertarian', 'Apolitical / Independent', 'Other'])
    .withMessage('Invalid political identity'),
  
  body('identity_strength')
    .isInt({ min: 1, max: 10 })
    .withMessage('Identity strength must be between 1 and 10'),
  
  body('political_party')
    .notEmpty()
    .withMessage('Political party is required')
    .isIn(['Democratic Party', 'Republican Party', 'Libertarian Party', 'Green Party', 'Independent / No affiliation', 'Other'])
    .withMessage('Invalid political party'),
  
  // Social Issues
  body('abortion_access')
    .notEmpty()
    .withMessage('Abortion access stance is required')
    .isIn(['Fully support access', 'Support with restrictions', 'Oppose except in specific cases', 'Fully oppose'])
    .withMessage('Invalid abortion access stance'),
  
  body('same_sex_marriage')
    .notEmpty()
    .withMessage('Same-sex marriage stance is required')
    .isIn(['Fully support', 'Neutral / No opinion', 'Oppose'])
    .withMessage('Invalid same-sex marriage stance'),
  
  body('equality_importance')
    .isInt({ min: 1, max: 10 })
    .withMessage('Equality importance must be between 1 and 10'),
  
  // Economic Policy
  body('tax_structure')
    .notEmpty()
    .withMessage('Tax structure preference is required')
    .isIn(['Higher taxes on the wealthy', 'Flat / fair tax', 'Lower taxes across all brackets'])
    .withMessage('Invalid tax structure preference'),
  
  body('welfare_stance')
    .notEmpty()
    .withMessage('Welfare stance is required')
    .isIn(['Strongly support expansion', 'Support current programs', 'Favor reduction or privatization'])
    .withMessage('Invalid welfare stance'),
  
  body('minimum_wage')
    .notEmpty()
    .withMessage('Minimum wage stance is required')
    .isIn(['Yes, significantly', 'Slightly', 'No, keep as is', 'Abolish federal minimum wage'])
    .withMessage('Invalid minimum wage stance'),
  
  // Security & Governance
  body('immigration_policy')
    .notEmpty()
    .withMessage('Immigration policy preference is required')
    .isIn(['Pathway to citizenship', 'Stricter border control', 'Balanced reform'])
    .withMessage('Invalid immigration policy preference'),
  
  body('gun_rights')
    .notEmpty()
    .withMessage('Gun rights stance is required')
    .isIn(['Strongly pro-gun rights', 'Support background checks / limited restrictions', 'Support strict regulation / bans'])
    .withMessage('Invalid gun rights stance'),
  
  body('global_affairs')
    .notEmpty()
    .withMessage('Global affairs stance is required')
    .isIn(['Yes, as a global leader', 'Only when directly threatened', 'No, focus domestically'])
    .withMessage('Invalid global affairs stance'),
  
  // Environment & Technology
  body('climate_change')
    .notEmpty()
    .withMessage('Climate change stance is required')
    .isIn(['Yes, urgent action', 'Moderate concern', 'Not a priority / overblown'])
    .withMessage('Invalid climate change stance'),
  
  body('renewable_energy')
    .notEmpty()
    .withMessage('Renewable energy stance is required')
    .isIn(['Strongly support', 'Neutral', 'Prefer fossil fuel independence'])
    .withMessage('Invalid renewable energy stance'),
  
  body('tech_regulation')
    .notEmpty()
    .withMessage('Tech regulation stance is required')
    .isIn(['Yes, strictly', 'Balanced regulation', 'No, minimal interference'])
    .withMessage('Invalid tech regulation stance'),
  
  // Meta-Preferences
  body('news_source')
    .notEmpty()
    .withMessage('News source is required')
    .isIn(['Social media', 'TV networks', 'Independent / alternative outlets', 'Academic / data-based sources'])
    .withMessage('Invalid news source'),
  
  body('media_trust')
    .isInt({ min: 1, max: 10 })
    .withMessage('Media trust must be between 1 and 10'),
  
  body('voting_preference')
    .notEmpty()
    .withMessage('Voting preference is required')
    .isIn(['The most experienced candidate', 'The most aligned candidate', 'The most independent-minded candidate'])
    .withMessage('Invalid voting preference')
];

// Routes
router.post('/', protect, onboardingValidation, saveOnboardingData);
router.get('/', protect, getOnboardingData);
router.put('/', protect, onboardingValidation, updateOnboardingData);

export default router;
