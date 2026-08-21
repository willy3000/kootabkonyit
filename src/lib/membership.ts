import type { MembershipTier } from './types';

export interface TierDefinition {
  tier: MembershipTier;
  name: string;
  points: number;
  requirement: string;
  tagline: string;
  benefits: string[];
  /** The tier the platform promotes as the natural target for new members. */
  highlighted?: boolean;
}

export const MEMBERSHIP_FEE_KES = 1200;

export const TIERS: TierDefinition[] = [
  {
    tier: 'bronze',
    name: 'Bronze',
    points: 0,
    requirement: 'Registered member',
    tagline: 'Where every member begins.',
    benefits: [
      'Access to public resources',
      'Read every article in the archive',
      'Community newsletter',
      'Comment on articles and stories',
    ],
  },
  {
    tier: 'silver',
    name: 'Silver',
    points: 10,
    requirement: '10 contribution points',
    tagline: 'For members who have started giving back.',
    benefits: [
      'Access to premium resources',
      'Download audio archives and recordings',
      'Submit stories for editorial review',
      'Everything in Bronze',
    ],
    highlighted: true,
  },
  {
    tier: 'gold',
    name: 'Gold',
    points: 50,
    requirement: '50 contribution points',
    tagline: 'For established contributors to the archive.',
    benefits: [
      'Ability to publish articles directly',
      'Access to the full research paper library',
      'Invitations to recording field trips',
      'Everything in Silver',
    ],
  },
  {
    tier: 'platinum',
    name: 'Platinum',
    points: 100,
    requirement: '100 contribution points',
    tagline: 'The custodians of the archive.',
    benefits: [
      'Community recognition',
      'Featured contributor badge',
      'Editorial voice on what gets archived next',
      'Everything in Gold',
    ],
  },
];

/** How members earn the points that move them between tiers. */
export const POINT_ACTIVITIES = [
  { action: 'Publish an approved article', points: 10 },
  { action: 'Share a library resource', points: 8 },
  { action: 'Record and submit an elder interview', points: 15 },
  { action: 'Translate an article into Kalenjin', points: 6 },
  { action: 'Verify or correct an archive entry', points: 3 },
  { action: 'Refer a member who joins', points: 2 },
];
