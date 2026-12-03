import type { FC, ReactNode } from 'react';

export type TID = string | number;

export type TUploaderStatus = 'client' | 'server' | 'error';

// fields of the context passed to open() or to droparea(),
// they are copied into every file selected through that call
export interface IUploaderContext {
  // called when a file is selected, before the upload starts
  selected?: (file: IUploaderFile) => void;
  // called when the upload of a file has finished
  uploaded?: (file: IUploaderFile) => void;
  // remove the file from data once it is uploaded
  temp?: boolean;
}

export interface IDropAreaContext extends IUploaderContext {
  dragEnter?: () => void;
  dragLeave?: () => void;
  // called after files are dropped
  drop?: () => void;
}

/**
 * A file in the uploader's `files`. The fields returned by the upload handler
 * or the server are merged into it. Declare such fields by merging into
 * this interface:
 *
 *     declare module "@svar/react-uploader" {
 *         interface IUploaderFile { url?: string }
 *     }
 */
export interface IUploaderFile extends IUploaderContext {
  id: TID;
  name: string;
  file?: File;
  status?: TUploaderStatus;
  error?: unknown;
}

// custom upload handler, used instead of posting the file to an URL
export type TUploadHandler = (
  file: IUploaderFile,
) => Promise<Partial<IUploaderFile>>;

// state object returned by useUploaderState(), shared between
// Uploader, UploaderList and custom controls through the `data` prop
export interface IUploaderState {
  readonly files: IUploaderFile[];
  // resolves when the last started upload has finished
  readonly ready: Promise<void | null>;
  // true while files are dragged over a drop area
  readonly drag: boolean;
  open: (ctx?: IUploaderContext) => void;
  // client: a file is being uploaded
  // error: a file has failed and no file is being uploaded
  // server: all files have been uploaded
  getState: () => TUploaderStatus;
  // turns a node into a drop area, returns a cleanup function
  droparea: (node: HTMLElement, ctx?: IDropAreaContext) => () => void;
  deleteFile: (id: TID) => void;
  deleteAll: () => void;
}

export declare function useUploaderState(
  initialFiles?: IUploaderFile[],
): IUploaderState;

export declare const Uploader: FC<{
  data?: IUploaderState;
  accept?: string;
  multiple?: boolean;
  folder?: boolean;
  uploadURL?: string | TUploadHandler;
  apiOnly?: boolean;
  disabled?: boolean;
  children?: ReactNode;
  // a file was selected
  onChange?: (file: IUploaderFile) => void;
  // the upload of a file has finished, status is the state of
  // all files (see getState)
  onUpload?: (file: IUploaderFile) => void;
}>;

export declare const UploaderList: FC<{
  data?: IUploaderState;
}>;
