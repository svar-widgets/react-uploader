import { Uploader, UploaderList, useUploaderState } from '../../src/index';

export default function BasicInit() {
  const data = useUploaderState();
  const state2 = useUploaderState();

  const uploadURL = 'http://localhost:3000/data';

  function handleUpload(ev) {
    console.log(ev);
  }

  return (
    <div className="wx-VDxuG3FL demo-box">
      <h4>Uploader with default drop zone</h4>
      <div className="wx-VDxuG3FL demo">
        <UploaderList data={data} />
        <Uploader uploadURL={uploadURL} data={data} onUpload={handleUpload} />
      </div>

      <h4>Disabled Uploader</h4>
      <div className="wx-VDxuG3FL demo">
        <UploaderList data={state2} />
        <Uploader
          disabled
          uploadURL={uploadURL}
          data={state2}
          onUpload={handleUpload}
        />
      </div>
    </div>
  );
}
