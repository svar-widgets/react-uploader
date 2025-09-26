import { Button } from '@svar-ui/react-core';
import { Uploader, useUploaderState } from '../../src/index';
import CustomButton from '../custom/CustomButton.jsx';

export default function OpenAPI() {
  const data = useUploaderState();

  // fake backend
  const uploadURL = (file) => {
    return Promise.resolve({
      ...file,
      status: 'server',
      url: 'http://some.com/files/' + file.id,
    });
  };

  const apiOnly = true;

  return (
    <div className="wx-OMlwunsp demo-box">
      <h4>Uploader API (used by a custom component)</h4>
      <div className="wx-OMlwunsp demo">
        <Uploader uploadURL={uploadURL} apiOnly={apiOnly}>
          <CustomButton uploader={data} />
        </Uploader>
      </div>

      <h4>Uploader API (used from the same component)</h4>
      <div className="wx-OMlwunsp demo">
        <Uploader
          multiple={false}
          uploadURL={uploadURL}
          data={data}
          apiOnly={apiOnly}
        />
        <Button onClick={() => data.open()}>Select file</Button>
        <div>
          {data.files.map((row, i) => (
            // preserving original rendering of each file as JSON
            <pre key={i}>{JSON.stringify(row)}</pre>
          ))}
        </div>
      </div>
    </div>
  );
}
