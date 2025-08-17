import { useState } from "react";

export const Load = ({id}) => {
   const [load, setLoad] = useState({
      load_id: id,
      power: "",
      priority: "",
   });

   const handlePowerChange = (e) => { 
        const loadPower= e.target.value;
        setLoad({...load, power: loadPower})
    };
   
    const handlePriorityChange = (e) => { 
        const loadPriority = e.target.value;
        setLoad({...load, priority: loadPriority})
    };
    console.log({load})
   return (
        
      <div className="load-inputs">
         <p>{id}</p>
         <label htmlFor="load-power">Power (W):</label>
         <input className="load-power"
               type="number"
               id="load-power"
               step={100}
               onChange={handlePowerChange}
         />
         <label htmlFor="load-priority">Priority:</label>
         <input className="load-priority"
               type="number"
               id="load-priority"
               min={1}
               max={6}
               onChange={handlePriorityChange}
         />
      </div>
   );
}