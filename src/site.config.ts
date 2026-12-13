// The one file to edit when PRISM's status changes.
//
// Today every call-to-action opens the public TestFlight beta.
// Launch day: set `cta` to "appstore" and fill in `appStoreUrl` + `appStoreId`.
// Every call-to-action switches to the App Store badge, and the Smart App
// Banner turns on in Safari. If the beta fills up or pauses, set `betaOpen`
// to false: the buttons become an email link.

export type CTA = 'testflight' | 'appstore';

export const site = {
  name: 'PRISM',
  tagline: 'Know what you’re ready to run.',
  description:
    'PRISM turns your Apple Health runs into race predictions, training load, and goal-race countdowns, with team tools for coaches. Free public beta on TestFlight.',
  contactEmail: 'grant@prismrunning.com',
  owner: 'Grant Schultz',

  cta: 'testflight' as CTA,
  testFlightUrl: 'https://testflight.apple.com/join/JsAgr4AA',
  betaOpen: true,
  // From IPHONEOS_DEPLOYMENT_TARGET in the app project. Update when it changes.
  minimumIOS: '26.5',
  testFlightAppUrl: 'https://apps.apple.com/app/testflight/id899247664',
  appStoreUrl: '',
  appStoreId: '',
} as const;
