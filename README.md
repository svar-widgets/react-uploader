<div align="center">
	
# SVAR React Uploader

[![npm](https://img.shields.io/npm/v/@svar-ui/react-uploader.svg)](https://www.npmjs.com/package/@svar-ui/react-uploader)
[![License](https://img.shields.io/github/license/svar-widgets/react-uploader)](https://github.com/svar-widgets/react-uploader/blob/main/license.txt)
[![npm downloads](https://img.shields.io/npm/dm/@svar-ui/react-uploader.svg)](https://www.npmjs.com/package/@svar-ui/react-uploader)

</div>

**SVAR React Uploader** is a lightweight, customizable React component for easy and intuitive file uploading, allowing users to drag and drop files or select them from their device. The component can be easily used with [SVAR React Core](https://github.com/svar-widgets/react-core/) library.

### :hammer_and_wrench: How to Use

To use the uploader, simply import the package and include the component in to .jsx file:

```jsx
	import { Uploader, UploaderList, useUploaderState } from "@svar-ui/react-uploader";
    import "@svar-ui/react-uploader/style.css";

    function MyComponent(){
	    const uploadURL = "http://localhost:3000/data";
        const data = useUploaderState();

        return (<Uploader {uploadURL} data={data} />);
    }
```
