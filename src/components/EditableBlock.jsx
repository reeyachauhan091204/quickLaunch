function EditableBlock({ value, onChange, tag = "p" }) {
  const Tag = tag;

  const handleBlur = (e) => {
    onChange(e.target.innerText);
  };

  return (
    <Tag
      contentEditable
      suppressContentEditableWarning
      onBlur={handleBlur}
      className="editable-block"
    >
      {value}
    </Tag>
  );
}

export default EditableBlock;
