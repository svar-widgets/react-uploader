import { Uploader, UploaderList, useUploaderState } from "../../src/index";

export default function BasicInit(props) {
  const data = useUploaderState();
  const state2 = useUploaderState();
  const state3 = useUploaderState([
        { id: "1", name: "file1.txt", status: "server", file: { size: 1024 } },
        { id: "2", name: "file2.txt", status: "server", file: { size: 2048 } },
        { id: "3", name: "file3.txt", status: "server", file: { size: 3072 } }
      ]);

  const uploadURL = "http://localhost:3000/data";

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

      <h4>Uploader with list of uploaded files</h4>
      <div className="wx-VDxuG3FL demo">
        <UploaderList data={state3} />
        <Uploader uploadURL={uploadURL} data={state3} />
      </div>
    </div>
  );
}