import './App.css'
import useSwitch from './useSwitch';
import useDate from "./useDate";
import useCustomPointer from "./useCustomPointer";
import useKeyPress from "./useKeyPress";


export function App() {
  // const [isOn, toggle] = useSwitch();

  //MILESTONE-1
  // return (
  //   <div>
  //     <h1>Il valore è: {isOn ? "ON" : "OFF"}</h1>
  //     <button onClick={toggle}>Cambia Stato</button>
  //   </div>
  // );


  //MILESTONE-2
//   const date = useDate();
// ​
//   return (
//     <div>
//       <h1>Data e ora attuali:</h1>
//       <p>{date.toLocaleString()}</p>
//     </div>
//   );

//MILESTONE-3
  // const customPointer = useCustomPointer("🔥");

  // return (
  //   <div>
  //     <h1>Sposta il mouse per vedere il cursore personalizzato!</h1>
  //     {customPointer}
  //   </div>
  // );


// BONUS TRACK
const isEnterPressed = useKeyPress("Enter");

  return (
    <div>
      <h1>Tieni premuto "Enter" per testare il custom hook</h1>
      <p>{isEnterPressed ? "Enter premuto! ✅" : "Aspettando input... ⌨️"}</p>
    </div>
  );
}



