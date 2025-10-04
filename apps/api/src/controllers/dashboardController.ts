import { Response } from 'express';
import { AuthRequest } from '../types/index.js';

// @desc    Get dashboard data
// @route   GET /api/dashboard
// @access  Private
export const getDashboard = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: 'User not found' });
      return;
    }

    const dashboardData = {
      message: `Welcome to your dashboard, ${user.firstName}!`,
      user: {
        _id: user._id.toString(),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
      },
      stats: {
        projects: 5,
        tasks: 12,
        teamMembers: 3
      },
      recentActivity: [
        { 
          id: 1, 
          description: 'Created new project "Polify App"', 
          timestamp: '2 hours ago' 
        },
        { 
          id: 2, 
          description: 'Completed task "Design Auth Screen"', 
          timestamp: '1 day ago' 
        }
      ],
      upcomingDeadlines: [
        { 
          id: 1, 
          task: 'Implement Registration API', 
          date: 'Tomorrow' 
        },
        { 
          id: 2, 
          task: 'Build Desktop UI', 
          date: 'Next Week' 
        }
      ]
    };

    res.status(200).json(dashboardData);
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Server error getting dashboard' });
  }
};
