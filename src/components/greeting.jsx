// import { FormLogic } from "../data/useFormLogic";

export const Greeting = ({ name }) => {
    return <h1 className="hello__text">Привіт, {name}!</h1>;
};
export const GreetingModal = ({inputValue, nameInInput, setNewName}) => {
  return (
    <div className="hello__modal">
      <input type="text" className="modal-name__input" placeholder="Введіть ваше ім'я" value={inputValue} onChange={nameInInput} />
      <button className="modal-name__btn" onClick={setNewName}>
        Змінити ім'я
      </button>
    </div>
  );
};
