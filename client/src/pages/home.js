import { useEffect, useState } from "react";
import axios from "axios";

export const Home = () => {
    const [loads, setLoads] = useState({
        1: {power: "1000", priority: "1", status: true},
        2: {power: "500", priority: "2", status: true},
        3: {power: "300", priority: "3", status: true},
        4: {power: "2000", priority: "5", status: true},
        5: {power: "1000", priority: "4", status: true},
        6: {power: "3000", priority: "6", status: true},
    });
    const [gridStatus, setGridStatus] = useState(true)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // useEffect(() => {
    //     const fetchSpec = async () => {
    //         try {
    //             const response = await axios.get("https://bar-specs-be.onrender.com/specs");
    //             setSpecs(response.data);
    //             setFilteredSpecs(response.data);
    //         } catch(err) {
    //             console.error(err);
    //             setError(err);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };
    //     fetchSpec();        
    // }, []);

    const handleChange = (id, key, value) => { 
        console.log([key])
        setLoads({...loads, [id]: { ...loads[id], [key]: value }})

    };

    const onSubmit = async (event) => {
        event.preventDefault();
        try {
            await axios.post("https://", {});
            alert("Loads Set");
        } catch(err) {
            console.error(err);
        }
    }
    console.log({loads})

    return (
        <div>
            <h1>Loads</h1>
            <div className="loads-container">
                <form onSubmit={onSubmit}>
                    <div className="load-container">
                        {Object.keys(loads).map((id) => 
                            <div key={id}>
                                <h3>Load {id}</h3>
                                <div className="load-inputs">
                                    <label htmlFor="load-power">Power (W):</label>
                                    <input className="load-power"
                                        type="number"
                                        id="load-power"
                                        step={100}
                                        value={loads[id].power}
                                        onChange={(e) => handleChange(id, "power", e.target.value)}
                                    />
                                    <label htmlFor="load-priority">Priority:</label>
                                    <input className="load-priority"
                                        type="number"
                                        id="load-priority"
                                        min={1}
                                        max={6}
                                        value={loads[id].priority}
                                        onChange={(e) => handleChange(id, "priority", e.target.value)}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                    <button className="loads-btn" type="submit"> Set Loads and Priorities</button>
                </form>
            </div>

            <h1>Grid Status</h1>
            <div className="active-switch"></div>
            <div>Grid: {gridStatus}</div>
            
        </div>
    );
}