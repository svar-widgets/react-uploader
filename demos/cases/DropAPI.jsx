import { Uploader, UploaderList, useUploaderState } from "../../src/index";
import CustomDropArea from "../custom/CustomDropArea.jsx";

export default function DropAPI() {
  const uploadURL = (file) => {
      return Promise.resolve({
        ...file,
          status: "server",
          url: "http://some.com/files/" + file.id,
        });
    
  };

  const apiOnly = true;

  const data = useUploaderState();

  return (
    <div className="wx-xY5y8VN4 demo-box">
      <h4>Uploader API (custom drop zone)</h4>
      <div className="wx-xY5y8VN4 demo">
        <Uploader apiOnly={apiOnly} uploadURL={uploadURL} data={data}>
          <CustomDropArea uploader={data} />
        </Uploader>
      </div>
    </div>
  );
}