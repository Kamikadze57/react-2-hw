import { useState } from "react";

export const FormLogic = () => {
  const [name, setname] = useState("");
  const [inputValue, setInputValue] = useState("");

  const nameInInput = (event) => {
    setInputValue(event.target.value);
  };
  const setNewName = () => {
    setname(inputValue);
    setInputValue('');
  };
  const [text, setText] = useState("");
  const [textareaValue, setTextareaValue] = useState("");
  const textInTextarea = (event) => {
    setTextareaValue(event.target.value);
  };
  const setNewText = () => {
    setText(textareaValue);
    setTextareaValue('');
  };
  return { name, inputValue, nameInInput, setNewName, text, textareaValue, textInTextarea, setNewText };
};
