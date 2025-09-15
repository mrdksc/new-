export default function UploadBox({ onFile }) {
  const onChange = (e) => {
    const file = e.target.files?.[0];
    if (file) onFile(file);
  };
  const onDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) onFile(file);
  };
  return (
    <div
      onDragOver={(e)=>e.preventDefault()}
      onDrop={onDrop}
      className="bg-card border border-border rounded-2xl shadow-soft p-8 text-center"
    >
      <p className="text-lg font-semibold mb-2">Upload pathology image</p>
      <p className="text-sm text-muted mb-4">PNG/JPEG/WSI • De-identify first</p>
      <label className="inline-block px-4 py-2 bg-teal text-white rounded-2xl hover:bg-teal-hover cursor-pointer focus-ring">
        Browse
        <input type="file" className="hidden" accept="image/*" onChange={onChange} />
      </label>
    </div>
  );
}
