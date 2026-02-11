import "./MiniPoll.css";
import ServeyCard from "../ServeyCard/ServeyCard";
import { useState } from "react";

function MiniPoll() {
  const [options, setOptions] = useState(["React", "Vue", "Svelte"]);
  const [counts, setCounts] = useState({ React: 0, Vue: 0, Svelte: 0 });
  const [inputVal, setInputVal] = useState("");

  function handleClick(e) {
    e.preventDefault();
    setCounts({ ...counts, [inputVal]: 0 });
    setOptions([...options, inputVal]);
  }

  function getHighestScore(){
    let max = 0;
    let maxName = "tie";
    let equal = 0;

    for(const key in counts){
        
        if(counts[key] > max){
            max = counts[key];
            maxName = key;
        }
    }

    return maxName === 'tie' ? 'tie' :  `${maxName} ${max}`;
  }

  return (
    <div>
      <div>
        {getHighestScore()}
      </div>
      {options.map((name) => {
        return <ServeyCard name={name} counts={counts} setCount={setCounts} />;
      })}
      <form>
        <label>Write Option</label>
        <input value={inputVal} onChange={(e) => setInputVal(e.target.value)} />
        <button onClick={handleClick}>Add</button>
      </form>
    </div>
  );
}

export default MiniPoll;
