import React from 'react'
import { Editor } from '@tinymce/tinymce-react';
import { Controller } from 'react-hook-form';


export default function RTE({ name, control, label, defaultValue = "" }) {
  return (
    <div className='w-full'>
      {label && <label className='inline-block mb-1 pl-1'>{label}</label>}

      <Controller
        name={name || "content"}
        control={control}
        render={({ field: { onChange } }) => (
          <Editor
            apiKey='1vz3pdcze8tn3q2iu8s6tq7bimd8ntdm8xi53coiopxekyok'
            init={{
              height: 500,
              plugins: [
                // Core editing features
                'anchor', 'autolink', 'charmap', 'codesample', 'emoticons', 'link', 'lists', 'media', 'searchreplace', 'table', 'visualblocks', 'wordcount',
                // Your account includes a free trial of TinyMCE premium features
                // Try the most popular premium features until Mar 5, 2026:
                'checklist', 'mediaembed', 'casechange', 'formatpainter', 'pageembed', 'a11ychecker', 'tinymcespellchecker', 'permanentpen', 'powerpaste', 'advtable', 'advcode', 'advtemplate', 'ai', 'uploadcare', 'mentions', 'tinycomments', 'tableofcontents', 'footnotes', 'mergetags', 'autocorrect', 'typography', 'inlinecss', 'markdown', 'importword', 'exportword', 'exportpdf'
              ],
              toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
              tinycomments_mode: 'embedded',
              tinycomments_author: 'Author name',
              mergetags_list: [
                { value: 'First.Name', title: 'First Name' },
                { value: 'Email', title: 'Email' },
              ],
              ai_request: (request, respondWith) => respondWith.string(() => Promise.reject('See docs to implement AI Assistant')),
              uploadcare_public_key: '85842ec649ed1917a583',
              setup: (editor) => {
                editor.on('keydown', (e) => {
                  const wordcount = editor.plugins.wordcount;
                  if (wordcount && wordcount.body.getWordCount() >= 200) {
                    // Allow backspace, delete, and arrow keys
                    const allowedKeys = [8, 46, 37, 38, 39, 40];
                    if (!allowedKeys.includes(e.keyCode)) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }
                });
              },
            }}
            initialValue={defaultValue || ""}

            onEditorChange={onChange}
          />
        )}
      /></div>
  )
}
// When the RTE editor changes, onEditorChange is triggered, and that calls the field’s onChange provided by Controller, so react-hook-form updates the form state.
