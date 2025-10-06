
import React from 'react';

const API_KEY = process.env.API_KEY;

// The API key is considered missing if it's not present or is still the placeholder value.
const isApiKeyMissing = !API_KEY || API_KEY.includes('YOUR_') || API_KEY.length < 10;

export const APIKeyChecker: React.FC<{children: React.ReactNode}> = ({ children }) => {
  if (isApiKeyMissing) {
    return (
      <div className="api-key-checker-overlay">
        <div className="api-key-checker-modal">
          <h1>Configuration Required</h1>
          <p>
            The Gemini API key has not been configured. This app cannot function without it.
          </p>
          <div className="instructions">
            <p>Please follow these steps:</p>
            <ol>
              <li>In the root directory of your project, create a new file named <code>.env</code></li>
              <li>Add the following line to the <code>.env</code> file, replacing the placeholder with your actual key:</li>
            </ol>
            <pre>
              <code>API_KEY=YOUR_GEMINI_API_KEY_HERE</code>
            </pre>
            <p className="restart-note">
              After creating the file, you must <strong>restart your local development server</strong> for the change to take effect.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
