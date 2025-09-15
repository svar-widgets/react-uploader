import { useState } from "react";
import { Uploader, UploaderList, useUploaderState } from "../../src/index";
import { Segmented, Locale } from "@svar-ui/react-core";
import { cn } from "@svar-ui/uploader-locales";
import { cn as cnCore } from "@svar-ui/core-locales";

import "./Localization.css";

export default function Localization(props) {
  const uploadURL = "http://localhost:3000/data";

  const langs = [
    { id: "en", label: "EN" },
    { id: "cn", label: "CN" },
  ];

  const [lang, setLang] = useState("en");

  const data = useUploaderState();

  return (
    <div className="wx-bqnm9AaB demo-box">
      <div className="wx-bqnm9AaB bar">
        {/* bind:value -> value + onChange */}
        <Segmented
          options={langs}
          value={lang}
          onChange={({ value }) => setLang(value)}
        />
      </div>

      {lang === "en" && (
        <div className="wx-bqnm9AaB demo">
          <UploaderList data={data} />
          <Uploader uploadURL={uploadURL} data={data} />
        </div>
      )}

      {lang === "cn" && (
        <Locale words={{ ...cn, ...cnCore }}>
          <div className="wx-bqnm9AaB demo">
            <UploaderList data={data} />
            <Uploader uploadURL={uploadURL} data={data} />
          </div>
        </Locale>
      )}
    </div>
  );
}