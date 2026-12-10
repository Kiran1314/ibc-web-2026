'use client';

import React from 'react';
import ReactQuill, { Quill } from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

// 1. Customize standard Paragraph (<p>) tag
const Block = Quill.import('blots/block');
class CustomBlock extends Block {
  static create(value) {
    const node = super.create(value);
    // Applied requested styles: word-break is set to normal to wrap without breaking words mid-letter
    node.setAttribute('style', "word-break: normal; overflow-wrap: break-word; font-size: 17px; line-height: 1.8; color: var(--txt2);");
    return node;
  }
}
CustomBlock.blotName = 'block';
CustomBlock.tagName = 'p';
Quill.register(CustomBlock, true);

// 2. Customize Blockquote (Quote Tool) to use your requested <div> structure
const Blockquote = Quill.import('formats/blockquote');
class CustomBlockquote extends Blockquote {
  static create(value) {
    const node = super.create(value);
    node.setAttribute('style', "width: 100%; margin: 38px 0; border-left: 3px solid var(--sage); padding-left: 20px;");
    return node;
  }
}
CustomBlockquote.blotName = 'blockquote';
CustomBlockquote.tagName = 'div';
CustomBlockquote.className = 'article-callout';
Quill.register(CustomBlockquote, true);

// Configure ALL text format tools for the toolbar
const modules = {
  toolbar: [
    [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
    [{ 'font': [] }, { 'size': ['small', false, 'large', 'huge'] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [{ 'align': [] }], // Text Alignment / Justify
    [{ 'list': 'ordered'}, { 'list': 'bullet' }, { 'indent': '-1'}, { 'indent': '+1' }],
    [{ 'color': [] }, { 'background': [] }],
    ['link', 'image', 'video'],
    ['clean']
  ],
  clipboard: { matchVisual: false }
};

export default function CustomEditor({ value, onChange }) {
  return (
    <>
      <style>{`
        /* Load the Work Sans font */
        @import url('https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,400;0,600;1,400&display=swap');
        
        /* Admin Editor CSS Variables (Allows visibility on white background) */
        :root {
          --sage: #6c8a7b;
          --txt2: #333333; 
        }

        /* Apply exact font requirements globally to the editor */
        .ql-container {
          font-family: 'Work Sans', sans-serif !important;
          font-style: normal !important;
          font-weight: 400 !important;
        }

        .ql-editor {
          min-height: 450px;
        }
        
        /* Simulate your frontend callout styling visually inside the editor */
        .ql-editor .article-callout {
          background-color: rgba(108, 138, 123, 0.05);
        }
      `}</style>
      
      <ReactQuill 
        theme="snow" 
        value={value} 
        onChange={onChange} 
        modules={modules}
        style={{ paddingBottom: '42px', color: '#000', backgroundColor: '#fff' }}
      />
    </>
  );
}