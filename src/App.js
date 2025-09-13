import logo from "./logo.svg";
import "./App.css";
import { Greeting, GreetingModal } from "./components/greeting";
import { Message, MessageForm } from "./components/message";
import { FormLogic } from "./data/useFormLogic";

function App() {
  const { name, text, textareaValue, textInTextarea, setNewText, inputValue, nameInInput, setNewName } = FormLogic();

  return (
    <div className="app">
      <header className="header">
        <img src={logo} className="header__logo" alt="logo" />
        {name && <Greeting name={name} />}
      </header>
      <main>
        <MessageForm textareaValue={textareaValue} textInTextarea={textInTextarea} setNewText={setNewText} />
        {text && <Message text={text} />}
        <GreetingModal inputValue={inputValue} nameInInput={nameInInput} setNewName={setNewName} />
      </main>
    </div>
  );
}

export default App;
