import { Router } from 'express';
import fetch from 'node-fetch';

import User from '../models/User.js';
import { signToken } from '../utils/jwt.js';

const router = Router();

const {
  LINKEDIN_CLIENT_ID,
  LINKEDIN_CLIENT_SECRET,
  LINKEDIN_REDIRECT_URI,
} = process.env;

// Step 1: Redirect user to LinkedIn auth page
router.get('/linkedin', (req, res) => {
  const scope = ['r_liteprofile', 'r_emailaddress'].join('%20');
  const authUrl =
    `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${LINKEDIN_CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(LINKEDIN_REDIRECT_URI)}` +
    `&state=pathsarthi&scope=${scope}`;
  res.redirect(authUrl);
});

// Step 2: LinkedIn redirects back here with ?code=
router.get('/linkedin/callback', async (req, res) => {
  const { code } = req.query;
  if (!code) return res.status(400).json({ error: 'Missing code' });

  try {
    // Exchange code for access token
    const tokenRes = await fetch(
      'https://www.linkedin.com/oauth/v2/accessToken',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          code,
          client_id: LINKEDIN_CLIENT_ID,
          client_secret: LINKEDIN_CLIENT_SECRET,
          redirect_uri: LINKEDIN_REDIRECT_URI,
        }),
      }
    );

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;
    if (!accessToken) throw new Error('Failed to get access token');

    // Fetch user profile (liteprofile)
    const profileRes = await fetch('https://api.linkedin.com/v2/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const profile = await profileRes.json();

    // Fetch email
    const emailRes = await fetch(
      'https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))',
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    const emailData = await emailRes.json();
    const email = emailData.elements?.[0]['handle~']?.emailAddress;

    // Upsert user
    const user = await User.findOneAndUpdate(
      { linkedinId: profile.id },
      {
        linkedinId: profile.id,
        name: `${profile.localizedFirstName} ${profile.localizedLastName}`,
        email,
      },
      { upsert: true, new: true }
    );

    // Sign JWT
    const token = signToken(user);

    // Redirect or send token
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'LinkedIn auth failed' });
  }
});

export default router;
