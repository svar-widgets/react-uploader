import { Button } from '@svar-ui/react-core';
import { Uploader, UploaderList, useUploaderState } from '../../src/index';

export default function CustomControls() {
  const data = useUploaderState();

  const uploadURL = 'http://localhost:3000/data';

  return (
    <div className="wx-eGiZ5tyn demo-box">
      <h4>Uploader with custom controls</h4>
      <div className="wx-eGiZ5tyn demo">
        <Uploader data={data} uploadURL={uploadURL}>
          <Button type="primary" onClick={() => data.open()}>
            Upload files
          </Button>
        </Uploader>
        <UploaderList data={data} />
      </div>
    </div>
  );
}
