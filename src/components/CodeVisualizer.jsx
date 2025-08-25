import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { a11yDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const CodeVisualizer = ({ code, currentLine }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-md p-4">
      <h3 className="text-lg font-medium text-white mb-2">Code</h3>
      <SyntaxHighlighter
        language="javascript"
        style={a11yDark}
        showLineNumbers
        wrapLines
        lineProps={(lineNumber) => {
          const style = { display: 'block', width: '100%' };
          if (lineNumber === currentLine) {
            style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
          }
          return { style };
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeVisualizer;
