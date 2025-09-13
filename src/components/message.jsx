export const Message = ({ text }) => {
  return <p className="user__text">{text}</p>;
};
export const MessageForm = ({ textareaValue, textInTextarea, setNewText }) => {
  return (
    <>
      <h2 className="main__title">Що у вас сьогодні на думці?</h2>
      <textarea className="user__textarea" placeholder="Введіть що бажаєте" value={textareaValue} onChange={textInTextarea} />
      <button className="user-send-text__btn" onClick={setNewText}>
        Відправити
      </button>
    </>
  );
};
