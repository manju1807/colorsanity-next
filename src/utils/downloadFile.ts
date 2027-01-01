/** Saves a URL or data URL under the given file name. */
export const downloadUrl = (url: string, fileName: string): void => {
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
};

export const downloadText = (text: string, fileName: string, type = 'text/plain'): void => {
  const url = URL.createObjectURL(new Blob([text], { type }));
  downloadUrl(url, fileName);
  URL.revokeObjectURL(url);
};
