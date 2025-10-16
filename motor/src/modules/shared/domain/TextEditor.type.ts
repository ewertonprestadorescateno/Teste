export type TextEditorContent = {
  type?: string;
  attrs?: Record<string, any>;
  content?: TextEditorContent[];
  marks?: {
    type: string;
    attrs?: Record<string, any>;
    [key: string]: any;
  }[];
  text?: string;
  [key: string]: any;
};
