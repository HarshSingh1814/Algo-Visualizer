import React, { useState } from 'react';
import AceEditor from 'react-ace';

import 'ace-builds/src-noconflict/mode-javascript';
import 'ace-builds/src-noconflict/mode-python';
import 'ace-builds/src-noconflict/mode-java';
import 'ace-builds/src-noconflict/mode-c_cpp';
import 'ace-builds/src-noconflict/theme-monokai';

const languages = ['javascript', 'python', 'java', 'c_cpp'];

const CodeEditor = () => {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-medium text-gray-800 mb-2">Code Editor</h3>
      <div className="mb-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Language
        </label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full p-2 border rounded-md"
        >
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>
      <AceEditor
        mode={language}
        theme="monokai"
        onChange={setCode}
        name="code-editor"
        editorProps={{ $blockScrolling: true }}
        value={code}
        width="100%"
        height="400px"
      />
    </div>
  );
};

export default CodeEditor;
