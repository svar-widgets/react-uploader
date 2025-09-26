import { useState, useCallback } from 'react';
import { Button } from '@svar-ui/react-core';

function CustomButton({ uploader }) {
  const [log, setLog] = useState([]);

  const testUpload = useCallback(() => {
    uploader.open({
      selected: (file) => {
        setLog((log) => [...log, `adding file: ${file.name}`]);
      },
      uploaded: (file) => {
        setLog((log) => [...log, file.url]);
      },
    });
  }, [uploader]);

  return (
    <div className="wx-TqV98YvS">
      <Button className="wx-TqV98YvS" onClick={testUpload}>
        Select file
      </Button>
      <h3 className="wx-TqV98YvS">Results:</h3>
      <pre className="wx-TqV98YvS">{log.map((line) => line + '\n')}</pre>
    </div>
  );
}

export default CustomButton;
