declare module 'react-quill' {
  import * as React from 'react';

  interface ReactQuillProps {
    value?: string;
    onChange?: (value: string) => void;
    readOnly?: boolean;
    theme?: string;
    placeholder?: string;
    modules?: any;
    formats?: string[];
    className?: string;
  }

  export default class ReactQuill extends React.Component<ReactQuillProps> {}
}
