import { Uploader, UploaderList, useUploaderState } from '../../src/index';

export default function ClientHandler() {
  const data = useUploaderState();

  // Helper to convert file to base64 (preserve original logic)
  function getBase64(file) {
    return new Promise((r) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => r(reader.result);
    });
  }

  // Uploader handler that returns a server-like response with base64 data
  function base64Uploader(f) {
    return getBase64(f.file).then((v) => {
      return {
        status: 'server',
        url: v,
        file: f.file,
        id: f.id,
        size: f.file.size,
      };
    });
  }

  // Preserve original upload event handler
  function handleUpload(ev) {
    console.log(ev);
  }

  return (
    <div className="wx-5SJsBJtQ demo-box">
      <h4>Uploader with custom handler (no server side)</h4>
      <div className="wx-5SJsBJtQ demo">
        {/* UploaderList receives the data instance */}
        <UploaderList data={data} />
        {Array.isArray(data.files) &&
          data.files.map((obj) =>
            obj.status === 'server' ? (
              <img
                key={obj.id}
                src={obj.url}
                alt=""
                style={{ width: '50px', height: '50px', objectFit: 'cover' }}
              />
            ) : null,
          )}
        {/* Preserve prop names exactly (uploadURL and onupload) */}
        <Uploader
          data={data}
          uploadURL={base64Uploader}
          onUpload={handleUpload}
        />
      </div>
    </div>
  );
}
