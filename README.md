# Netlify Functions

Place trusted server-side operations here (for example, subscription verification or Firebase Admin SDK custom-claim administration).

Never put Firebase service-account JSON, private API keys, payment secrets or admin passwords in frontend files. Configure secrets in Netlify environment variables. This starter intentionally does not implement payments or expose an endpoint to self-assign admin privileges.
