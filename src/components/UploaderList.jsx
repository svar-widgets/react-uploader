import { useContext } from 'react';
import { useUploaderState } from './UploaderState';
import { context } from '@svar-ui/react-core';
import { locale } from '@svar-ui/lib-dom';
import { en } from '@svar-ui/uploader-locales';

import './UploaderList.css';

const UploaderList = ({ data }) => {
  // Use provided data or create new state
  const ownState = useUploaderState();
  const uploaderState = data || ownState;

  // Get locale context, fall back to built-in English locale if none provided
  const localeContext = useContext(context.i18n);
  const _ = (localeContext || locale(en)).getGroup('uploader');

  const fileSize = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB'];

  const formatSize = (size) => {
    let index = 0;
    while (size > 1024) {
      index++;
      size = size / 1024;
    }
    return Math.round(size * 100) / 100 + ' ' + _(fileSize[index]);
  };

  if (!uploaderState.files || uploaderState.files.length === 0) {
    return null;
  }

  return (
    <div className="wx-LT1A8tb8 wx-layout">
      <div className="wx-LT1A8tb8 wx-header">
        <i
          className="wx-LT1A8tb8 wx-icon wxi-close"
          onClick={() => uploaderState.deleteAll()}
        ></i>
      </div>
      <div className="wx-LT1A8tb8 wx-list">
        {uploaderState.files.map((obj) => (
          <div key={obj.id} className="wx-LT1A8tb8 wx-row">
            <div className="wx-LT1A8tb8 wx-file-icon"></div>
            <div className="wx-LT1A8tb8 wx-name">{obj.name}</div>
            {obj.file && (
              <div className="wx-LT1A8tb8 wx-size">{formatSize(obj.file.size)}</div>
            )}
            <div className="wx-LT1A8tb8 wx-controls">
              {obj.status === 'client' && (
                <i className="wx-LT1A8tb8 wx-icon wxi-spin wxi-loading"></i>
              )}
              {obj.status === 'error' && (
                <>
                  <i className="wx-LT1A8tb8 wx-icon wxi-alert"></i>
                  <i
                    className="wx-LT1A8tb8 wx-icon wxi-close"
                    onClick={() => uploaderState.deleteFile(obj.id)}
                  ></i>
                </>
              )}
              {(!obj.status || obj.status === 'server') && (
                <>
                  <i className="wx-LT1A8tb8 wx-icon wxi-check"></i>
                  <i
                    className="wx-LT1A8tb8 wx-icon wxi-close"
                    onClick={() => uploaderState.deleteFile(obj.id)}
                  ></i>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UploaderList;
