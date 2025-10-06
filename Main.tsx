import React from 'react';
import App from './App';
import EditorApp from './EditorApp';
import { APIKeyChecker } from './components/APIKeyChecker';

const Main: React.FC = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const isEditorMode = urlParams.get('mode') === 'editor';

  const AppToRender = isEditorMode ? <EditorApp /> : <App />;

  return (
    <APIKeyChecker>
      {AppToRender}
    </APIKeyChecker>
  );
};

export default Main;