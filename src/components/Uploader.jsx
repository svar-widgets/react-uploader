import { useRef, useEffect, useContext, useState } from 'react';
import { useUploaderState } from './UploaderState';
import { context } from '@svar-ui/react-core';
import { defaultLocale } from './helpers';
import './Uploader.css';

// Simple uid generator function
const uid = () => Math.random().toString(36).substr(2, 9);

const Uploader = ({
  data,
  accept = '',
  multiple = true,
  folder = false,
  uploadURL = '',
  apiOnly = false,
  disabled = false,
  children,
  onChange,
  onUpload,
}) => {
  const inputRef = useRef(null);
  const dropzoneRef = useRef(null);
  const [lastCtx, setLastCtx] = useState({});

  // Use provided data or create new state
  const ownState = useUploaderState();
  const uploaderState = data || ownState;

  // Get locale context or create default
  const localeContext = useContext(context.i18n);
  const _ = defaultLocale(localeContext, 'uploader');

  // Set folder attribute on mount
  useEffect(() => {
    if (inputRef.current && folder) {
      inputRef.current.webkitdirectory = true;
    }
  }, [folder]);

  // Setup droparea
  useEffect(() => {
    if (!apiOnly && dropzoneRef.current && !disabled) {
      return uploaderState.droparea(dropzoneRef.current);
    }
  }, [apiOnly, disabled, dropzoneRef]);

  const defaultUploader = (obj) => {
    const formData = new FormData();
    formData.append('upload', obj.file);

    const config = {
      method: 'POST',
      body: formData,
    };

    return fetch(uploadURL, config)
      .then((res) => res.json())
      .then(
        (data) => ({ id: obj.id, ...data }),
        () => ({ id: obj.id, status: 'error' }),
      )
      .catch((error) => {
        console.log(error);
        return { id: obj.id, status: 'error' };
      });
  };

  const updateData = (id, result) => {
    const file = uploaderState.updateFile(id, result);

    const res = { ...file, status: uploaderState.getState() };
    if (file && file.uploaded) file.uploaded(res);
    if (onUpload) onUpload(res);

    if (file.temp) uploaderState.deleteFile(file.id);
  };

  const upload = (obj) => {
    if (!obj) return;

    const request =
      typeof uploadURL === 'function' ? uploadURL(obj) : defaultUploader(obj);

    uploaderState.setReady(
      request
        .then((r) => {
          r.status = r.status || 'server';
          updateData(obj.id, r);
        })
        .catch((error) => {
          updateData(obj.id, { status: 'error', error });
        }),
    );
  };

  const addFile = (file, ctx) => {
    const obj = {
      ...(ctx || lastCtx),
      id: uid(),
      status: 'client',
      name: file.name,
      file,
    };

    if (obj.selected) obj.selected(obj);
    if (onChange) onChange(obj);

    uploaderState.addFile(obj, multiple);

    upload(obj);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const flatten = (item, path, ctx) => {
    if (item.isFile) {
      item.file((file) => {
        addFile(file, ctx);
      });
    } else if (item.isDirectory) {
      const dir = item.createReader();
      dir.readEntries((files) => {
        files.forEach((file) => {
          flatten(file, path + file.name + '/', ctx);
        });
      });
    }
  };

  const add = (ev) => {
    const files = Array.from(ev.target.files);
    files.forEach((f) => addFile(f));
  };

  const drop = (ev, ctx) => {
    const items = Array.from(ev.dataTransfer.items);
    items.forEach((item) => {
      const entry = item.webkitGetAsEntry();
      if (entry) flatten(entry, '', ctx);
    });
  };

  const open = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  // React to signal changes
  useEffect(() => {
    if (uploaderState.signal) {
      const [name, ctx, ev] = uploaderState.signal;
      setLastCtx(ctx);

      if (name === 'click') {
        open();
      } else if (name === 'drop') {
        drop(ev, ctx);
      }

      // Clear signal after handling
      uploaderState.setSignal(null);
    }
  }, [uploaderState.signal]);

  if (apiOnly) {
    return (
      <>
        <input
          type="file"
          className="wx-at1A8tb8 wx-input"
          ref={inputRef}
          onChange={add}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
        />
        {children}
      </>
    );
  }

  return (
    <div
      className={`wx-at1A8tb8 wx-label ${uploaderState.drag ? 'wx-active' : ''} ${disabled ? 'wx-disabled' : ''}`}
      ref={dropzoneRef}
    >
      <input
        type="file"
        className="wx-at1A8tb8 wx-input"
        ref={inputRef}
        onChange={add}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
      />
      {children ? (
        children
      ) : (
        <div className="wx-at1A8tb8 wx-dropzone">
          <span>
            {_('Drop files here or')}{' '}
            <span className="wx-at1A8tb8 wx-action" onClick={open}>
              {_('select files')}
            </span>
          </span>
        </div>
      )}
    </div>
  );
};

export default Uploader;
