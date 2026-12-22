---
title: Privacy Policy
description: What PRISM stores, where, who can see it, and how to delete it.
effective: 2026-12-22
---

<!-- Copied verbatim from the app repo docs/privacy.html (the copy the app links to). Keep the two in sync. -->


<p>PRISM is a running app for race predictions, training load, and PR tracking. This page explains what it stores, where, and who can see it. The short version: PRISM keeps what it needs to work, shows it only to the people you choose, and never sells it, uses it for ads, or tracks you across other apps.</p>

<h2>Apple Health</h2>
<p>If you allow it, PRISM reads your workouts, heart rate, and date of birth from Apple Health. It saves to Apple Health only the runs you record or log by hand in PRISM. A recorded run is saved with its laps, steps and, outdoors, its route. PRISM never uploads your route. A run you log by hand is saved with its date, time and distance, marked as entered by hand, and follows the same sharing settings as your other runs. You can edit or delete it in PRISM, which also changes it in Apple Health and, once your iPhone is online, in the runs you share with coaches. If the run is more than about six weeks old, editing it removes it from what coaches see.</p>
<ul>
  <li><strong>Heart rate and date of birth stay on your iPhone</strong> unless you share runs with a coach (below). They are used on the device to calculate training load and age grading.</li>
  <li><strong>These summaries do leave the device:</strong> your training status (for example "productive", with its load ratio), which your teammates and coaches can see; your weekly mileage totals (and whether a week includes runs from Garmin), uploaded only if you turn on "Share weekly miles with my teams" in Settings; and run summaries, uploaded only if you turn on "Share runs with coaches" for a team.</li>
  <li><strong>Run sharing is off until you turn it on, team by team.</strong> For each run in roughly the last six weeks and every run after, PRISM uploads the date and start time, distance, time, pace, average heart rate, elevation gain, whether it was indoors, and whether it came from Apple Health or Garmin, with the Garmin device name for a Garmin run. Never maps, routes, or GPS. Only the coaches of the teams you turned it on for can see them, and only while you're on that team. Teammates never can. Turning it off for your last team, or leaving that team, deletes every run you shared.</li>
  <li>Health data is never used for advertising or marketing, never sold, and never shared with data brokers.</li>
</ul>

<h2>Garmin</h2>
<p>Connecting Garmin is being tested and is not available to everyone yet. When it is, and only if you connect Garmin in Settings, you sign in on Garmin's own page and choose what PRISM may access. PRISM never sees your Garmin password.</p>
<ul>
  <li><strong>What PRISM receives:</strong> a summary of each run you record on your Garmin device after you connect: the date and start time, run type (for example treadmill or trail), distance, time, average and maximum heart rate, elevation gain, and the device name. PRISM does not receive or keep maps, routes, or GPS data from Garmin.</li>
  <li><strong>Where it is kept:</strong> Garmin sends these summaries to PRISM's server, so, unlike Apple Health data, they are stored in your PRISM account with Supabase. Inside PRISM, Garmin runs follow exactly the same sharing settings as your Apple Health runs, described above: nothing is shared unless you turned that setting on. If a run from Garmin can't be saved right away, PRISM's server holds that one summary for up to 7 days to try again, then deletes it.</li>
  <li><strong>Sign-in keys:</strong> the access keys Garmin issues for your account are encrypted and stored only on PRISM's server, never in the app, and are used only to receive your runs from Garmin.</li>
  <li><strong>Your choices:</strong> you can see every Garmin run PRISM stored in the app. You can withdraw your consent at any time by disconnecting: Settings → Garmin → Disconnect removes PRISM's access to your Garmin account and deletes the keys, and you choose whether PRISM also deletes the Garmin runs it stored. Removing PRISM from your Garmin Connect account removes access and deletes those runs. To get a copy of your Garmin data or ask for a correction, email <a href="mailto:grant@prismrunning.com">grant@prismrunning.com</a>; we answer within 30 days.</li>
  <li>Garmin data is never used for advertising or marketing, never sold, never shared with data brokers, and never used to train or improve AI models. No analytics or AI service processes it. Garmin's own handling of your data is covered by <a href="https://www.garmin.com/privacy/connect">Garmin's privacy notice</a>.</li>
</ul>

<h2>What your account stores</h2>
<ul>
  <li><strong>Account:</strong> your email address, first and last name, display name, and @username.</li>
  <li><strong>Running:</strong> races you log or import (name, distance, time, date, and course type if you set one), goal races and their prediction history, and your training status.</li>
  <li><strong>Social:</strong> friends, teams you join or coach, team workouts and completions, post-workout check-ins you send your coaches (effort, how you felt, soreness, whether something hurts, an optional note) and replies to them, meets your coach schedules and the results they record for you (event, time, place, or did not start / finish), training groups your coach puts you in, a 5K pace reference your coach sets for you (and an optional note), and cheers and comments on activities.</li>
  <li><strong>Profile (all optional):</strong> up to three races you pin and a few words on each, a bib color, what you're "Running for", and whether you show a team and your next race.</li>
  <li><strong>Safety:</strong> the people you block (with their name as you saw it), and reports you send: who and what you reported, the reason, your optional note, and a copy of the reported text as it was then (for a profile: the name, "Running for" line, pinned-race words and next race's name). If you report a check-in or a reply to one, that copy can include what it said about an injury or how someone felt.</li>
  <li><strong>Notifications:</strong> a record of activity that concerns you (who cheered or commented on your races, friend requests, workouts from your coach, check-ins your athletes send and replies to yours, meet results your coach records, and being made a coach) and whether you've seen it; which notifications you want; and, if you allow notifications, your device's push token.</li>
</ul>
<p>Some settings (widget choices, age-grading details, onboarding progress) and your shoes are kept only on your device. So are the title, effort and note on a run you log by hand, and forms and comments you start and don't finish. If you also log that run as a race, its title fills in the race name, which is shared like any race you log. Unfinished forms and comments stay for up to a week, and signing out deletes them. Your shoes and what you wrote about a run stay when you sign out, hidden from other accounts; deleting your account on that device deletes them. If you use PRISM on Apple Watch, your iPhone sends your next goal races (with distance, goal time, PRISM’s prediction and range, and the surface and hills you entered) and the coming week’s team workouts to your own paired Watch. PRISM’s servers aren’t involved in that, and nobody else gets it.</p>

<h2>Who can see it</h2>
<ul>
  <li><strong>Friends</strong> you accept see the races you log or import (name, distance, time, date, and course type if you set one), including your race activity in their feed.</li>
  <li><strong>Cheers and comments:</strong> a comment is seen by the person whose race it's on and by their friends, teammates and coaches, who may not be your friends. Only the person whose race it is sees who cheered; others see just the number of cheers.</li>
  <li><strong>Teammates and coaches</strong> see your team membership, the races you log or import (name, distance, time, date, and course type if you set one), training status, workout completions, and (if you opt in) weekly mileage. Goal races are private to you unless you choose to show your next one on your profile (below).</li>
  <li><strong>Your profile</strong> (pinned races and your words on them, bib color, "Running for" line, and team name if you turn it on) is seen by your friends, your teammates and your coaches. If you show a team, your friends, and teammates and coaches on your other teams, see its name too. You can share your profile as an image; it never includes your team or next race.</li>
  <li><strong>Your next race</strong> is off until you turn it on. Friends and teammates then see its name, distance and date through race day, never your goal time or predictions. Coaches of your teams don't see it on your profile, even if they're also your friend.</li>
  <li><strong>Coaches only</strong> see the run summaries you choose to share with their team, and whether you share them.</li>
  <li><strong>Meet results</strong> your coach records are seen by everyone on that team. A result becomes one of your races only if you choose to add it. Leaving the team deletes your meet results on it. Coaches can share a meet recap image; it shows first names and last initials unless the coach turns on full names.</li>
  <li><strong>Training groups</strong> (like "Varsity" or "JV") are set by your team's coaches. Everyone on the team can see the groups and who is in each. Leaving the team takes you out of its groups.</li>
  <li><strong>Pace references</strong> — a 5K time your coach sets to pace your workouts — are seen only by you and the coaches of that team. Leaving the team deletes it. Coaches can share a pace sheet (PDF, spreadsheet or image) listing their athletes' target paces.</li>
  <li><strong>Season plans</strong> (each week's phase, focus and planned miles) are written by coaches and can be read by everyone on the team. Workouts a coach saves as drafts are seen only by that team's coaches until they're published. A coach can share a workout template with the team's other coaches; leaving the team stops sharing it.</li>
  <li><strong>Check-ins</strong> are seen only by you and the coaches of that team — never teammates. You can change one for 3 days and delete it any time; leaving the team deletes your check-ins on it.</li>
  <li><strong>Team records</strong> are worked out on each phone from races and meet results your teammates can already see, so your marks appear on your team's record board while you're on the team. A coach can also type in a record (a name, event, time and optional date) — for example an old school record, or yours, so it stays on the board after you leave. Those typed records are seen by everyone on that team and aren't linked to anyone's account; ask your coach to remove one. Coaches can share the board as an image with first names and last initials unless they turn on full names.</li>
  <li><strong>Season reports</strong> gather what your coaches can already see about you over a season (predicted 5K, weekly miles you share, workouts done, check-ins, meet results). Only you and your team's coaches can open yours; a coach can share it as a PDF or image, and chooses whether check-ins are included.</li>
  <li><strong>Blocks</strong> are seen only by the person who made them; the other person isn't told. Blocking ends a friendship, hides your race posts, comments and cheers from each other, and deletes their comments and cheers on your races. It also hides your profile extras (pinned races, words, team and next race) from each other, even on a shared team. Otherwise it doesn't change what teammates and coaches can see on a shared team, including the races you log or import.</li>
  <li><strong>Reports</strong> are read only by the people who run PRISM, to decide what to do. The person you report isn't told who reported them. If someone may be in danger, or the law requires it, a report may be shared with the authorities.</li>
  <li>Other people can find you by your exact @username or email address in order to send a friend request.</li>
</ul>

<h2>Where it is stored</h2>
<p>You can sign in with your email address (a password or a one-time code), Sign in with Apple, or Google. With Apple or Google, PRISM receives only your name and email address from them — if you choose Apple's Hide My Email, that's a private relay address that forwards to you — and never your Apple or Google password.</p>
<p>Account data is stored with <a href="https://supabase.com">Supabase</a>, our database and sign-in provider, and is sent over encrypted connections. If you connect Garmin, run summaries from Garmin are stored there too (see "Garmin" above). Access rules on the database limit each record to you and the people listed above. PRISM contains no advertising, analytics, or tracking software.</p>
<p>Push notifications are delivered by Apple Push Notification service, so the text of a notification (for example, the name of the friend who commented and the first part of their comment) passes through Apple to reach your device. Notifications about check-ins never include the note, whether something hurts, or a reply's text — only who checked in or replied. Your weekly recap, streak and run reminders are scheduled on your device and never leave it.</p>
<p>If PRISM crashes or freezes, iOS may hand it a crash report (which code was running when it stopped, plus your iPhone model, iOS version and region setting; not your runs, races or location). PRISM keeps the last five on your phone and never sends them on its own. They leave your phone only if you tap Share crash reports in Settings and choose where to send them.</p>

<h2>Deleting your data</h2>
<p>You can delete your account at any time in the app: <strong>Settings → your profile → Delete Account</strong>. This immediately and permanently deletes your account and everything listed above, except reports (below). A team you’re head coach of passes to its longest-serving assistant coach, with the workouts you posted on it, and they’re told; a team with no other coach is deleted, and the app tells you which before you confirm. Signing out removes your races and goal races from your iPhone, and clears them and your team workouts from your Apple Watch the next time the two connect. Deleting your account also disconnects Garmin and deletes the Garmin runs PRISM stored. Your data in Apple Health and in your Garmin account is never affected.</p>
<p>Deleting an account doesn't erase a report about it, so nobody can avoid a report by leaving. If you sent the report, your name and note are removed from it and the rest is kept. Reports are deleted 90 days after they're dealt with, and after 12 months at most, unless the law or an open safety case requires keeping more of it, or keeping it longer.</p>

<h2>Children</h2>
<p>PRISM is not directed at children under 13 and does not knowingly collect their information.</p>

<h2>Changes and contact</h2>
<p>PRISM is built by Grant Schultz and operated by Jeff Schultz, sole proprietor. If this policy changes, the new version will be posted here with a new effective date. Questions: <a href="mailto:grant@prismrunning.com">grant@prismrunning.com</a>.</p>

