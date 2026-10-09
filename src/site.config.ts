// The one file to edit when PRISM's status changes.
//
// Launch day: set `cta` to "appstore" and fill in `appStoreUrl` + `appStoreId`.
// Every call-to-action on the site switches to the App Store badge, and the
// Smart App Banner turns on in Safari.

export type CTA = 'waitlist' | 'testflight' | 'appstore';

export const site = {
  name: 'PRISM',
  tagline: 'Know what you’re ready to run.',
  description:
    'PRISM turns your Apple Health runs into race predictions, training load, and goal-race countdowns, with team tools for coaches.',
  contactEmail: 'grantschultz091@gmail.com',
  owner: 'Grant Schultz',

  cta: 'waitlist' as CTA,
  testFlightUrl: '',
  appStoreUrl: '',
  appStoreId: '',

  // Flip to true once the waitlist migration (20261009120000_add_waitlist)
  // is applied in production. Until then the form is an email link.
  waitlistLive: false,

  // Public values: the same anon key ships inside the iOS app. Anonymous
  // visitors can only call join_waitlist(); they can't read the list.
  supabaseUrl: 'https://zssgoizuuopnbvflkcnu.supabase.co',
  supabaseAnonKey:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpzc2dvaXp1dW9wbmJ2ZmxrY251Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ5OTQyMDIsImV4cCI6MjEwMDU3MDIwMn0.ZHmUdGVn0MyG0-upAhPtiecMP-qcFewL5LdulvwN6TA',
} as const;
