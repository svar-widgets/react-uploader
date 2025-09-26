import { useState, useRef, useEffect } from 'react';
import './CustomDropArea.css';

export default function CustomDropArea({ children, uploader }) {
  const [log, setLog] = useState([]);
  const node = useRef();

  useEffect(() => {
    if (node.current && uploader) {
      return uploader.droparea(node.current, {
        temp: true,
        selected: (file) => {
          setLog((log) => [...log, `adding file: ${file.name}`]);
        },
        uploaded: (file) => {
          setLog((log) => [...log, file.url]);
        },
        dragEnter: () => {
          node.current.classList.toggle('active');
        },
        dragLeave: () => {
          node.current.classList.toggle('active');
        },
      });
    }
  }, [uploader]);

  return (
    <div className="wx-nofmG3Rx area" ref={node}>
      {children ? (
        children()
      ) : (
        <>
          <div className="wx-nofmG3Rx block">Drop files here</div>
          {log.length ? (
            <div className="wx-nofmG3Rx block">
              <h4>Results:</h4>
              <pre>{log.map((line) => line + '\n')}</pre>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
