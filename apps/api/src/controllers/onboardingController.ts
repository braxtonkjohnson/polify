import { Request, Response } from 'express';
import User from '../models/User.js';
import { OnboardingData } from '../types/index.js';
import { validationResult } from 'express-validator';

// Save onboarding data
export const saveOnboardingData = async (req: Request, res: Response) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    const onboardingData: OnboardingData = req.body;

    // Update user with onboarding data
    const user = await User.findByIdAndUpdate(
      userId,
      {
        politicalBeliefs: onboardingData,
        onboardingCompleted: true
      },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Onboarding data saved successfully',
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        onboardingCompleted: user.onboardingCompleted,
        politicalBeliefs: user.politicalBeliefs
      }
    });

  } catch (error) {
    console.error('Error saving onboarding data:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error : undefined
    });
  }
};

// Get onboarding data (for editing)
export const getOnboardingData = async (req: Request, res: Response) => {
  try {
    const userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    const user = await User.findById(userId).select('politicalBeliefs onboardingCompleted');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        onboardingCompleted: user.onboardingCompleted,
        politicalBeliefs: user.politicalBeliefs
      }
    });

  } catch (error) {
    console.error('Error fetching onboarding data:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error : undefined
    });
  }
};

// Update onboarding data (for editing existing data)
export const updateOnboardingData = async (req: Request, res: Response) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    const onboardingData: OnboardingData = req.body;

    // Update user with new onboarding data
    const user = await User.findByIdAndUpdate(
      userId,
      {
        politicalBeliefs: onboardingData
      },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Onboarding data updated successfully',
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        onboardingCompleted: user.onboardingCompleted,
        politicalBeliefs: user.politicalBeliefs
      }
    });

  } catch (error) {
    console.error('Error updating onboarding data:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error : undefined
    });
  }
};
