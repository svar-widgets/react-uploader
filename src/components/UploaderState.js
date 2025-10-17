import { useState, useRef } from 'react';

class UploaderStateCore {
  constructor(setFiles, setReady, setSignal, setDrag, initialFiles) {
    // Store setters for state updates
    this.setFiles = setFiles;
    this.setReady = setReady;
    this.setSignal = setSignal;
    this.setDrag = setDrag;

    // Initialize with files if provided
    if (initialFiles && initialFiles.length) {
      this.setFiles(initialFiles);
    }
  }

  open(ctx) {
    this.setSignal(['click', ctx || {}]);
  }

  // returns client if any file is being uploaded
  // returns error if any file has failed and no file is being uploaded
  // returns server if all files have been uploaded
  getState() {
    let status = 'server';
    const files = this.files;
    for (let i = 0; i < files.length; i++) {
      if (files[i].status === 'client') return 'client';
      if (files[i].status === 'error') status = 'error';
    }
    return status;
  }

  droparea(node, ctx) {
    ctx = ctx || {};

    const handleDragEnter = () => {
      if (ctx.dragEnter) ctx.dragEnter();
      this.setDrag(true);
    };

    const handleDragLeave = () => {
      if (ctx.dragLeave) ctx.dragLeave();
      this.setDrag(false);
    };

    const handleDragOver = (ev) => {
      ev.preventDefault();
    };

    const handleDrop = (ev) => {
      ev.preventDefault();
      this.setDrag(false);
      this.setSignal(['drop', ctx, ev]);
      if (ctx.dragLeave) ctx.dragLeave();
      if (ctx.drop) ctx.drop();
    };

    node.addEventListener('dragenter', handleDragEnter);
    node.addEventListener('dragleave', handleDragLeave);
    node.addEventListener('dragover', handleDragOver, true);
    node.addEventListener('drop', handleDrop, true);

    // Return cleanup function for React
    return () => {
      node.removeEventListener('dragenter', handleDragEnter);
      node.removeEventListener('dragleave', handleDragLeave);
      node.removeEventListener('dragover', handleDragOver, true);
      node.removeEventListener('drop', handleDrop, true);
    };
  }

  updateFile(id, result) {
    const ind = this.files.findIndex((i) => i.id === id);
    if (ind === -1) return;

    const updatedFiles = [...this.files];
    updatedFiles[ind] = { ...updatedFiles[ind], ...result };
    this.files = updatedFiles;
    this.setFiles(this.files);

    return this.files[ind];
  }

  deleteFile(id) {
    this.files = this.files.filter((i) => i.id !== id);
    this.setFiles(this.files);
  }

  addFile(obj, multiple) {
    if (multiple) {
      this.files = [...this.files, obj];
    } else {
      this.files = [obj];
    }

    this.setFiles(this.files);
  }

  deleteAll() {
    this.files = [];
    this.setFiles(this.files);
  }
}

// Custom hook that creates and manages the UploaderState
export function useUploaderState(initialFiles) {
  const [files, setFiles] = useState(initialFiles || []);
  const [ready, setReady] = useState(Promise.resolve(null));
  const [signal, setSignal] = useState(null);
  const [drag, setDrag] = useState(false);

  // Use ref to maintain a stable instance across renders
  const stateRef = useRef();

  // Create the state instance only once
  if (!stateRef.current) {
    stateRef.current = new UploaderStateCore(
      setFiles,
      setReady,
      setSignal,
      setDrag,
      initialFiles,
    );
  }

  // Keep the instance in sync with current state values
  // This allows methods to access the latest state
  stateRef.current.files = files;
  stateRef.current.ready = ready;
  stateRef.current.signal = signal;
  stateRef.current.drag = drag;

  return stateRef.current;
}
