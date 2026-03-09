## Packages
react-dropzone | For handling drag and drop file uploads cleanly

## Notes
The backend expects the file upload in a field named 'image' as multipart/form-data.
The backend processing might take a moment, so we handle a prolonged loading state visually.
Images for history use the imageUrl returned by the API.
