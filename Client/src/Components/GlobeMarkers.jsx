import { useState, useEffect } from 'react';
import GlobeComponent from './GlobeComponent';
import TrendChart from './TrendChart';

/***
 * @param years
 * @param selectedYear
 * @param onChange
 * @return dropdown menu
 * Creates the drop down menu with the fetched years
 * Set the selected year when the user clicks on any of the options
 */
function RecordYearsDropDown({years, selectedYear, onChange}){
    return(
        <div className="drop-down">
            <label htmlFor="select">
                {'Recorded Years: '}
                <select id='select' value={selectedYear} onChange={(e) => onChange(e.target.value)}>
                    <option value="">Select a recorded year</option>
                    {years.map((year, index) => 
                        <option key={index} value={year}>
                            {year}
                        </option>
                    )}
                </select>
            </label>
        </div>
    );
}

/***
 * @return div
 * Fetches data from the routes and passes them to the needed functions/components
 */
export function EndangeredAnimalsLocation(){
    // for loading
    const [loadingAnimals, setLoadingAnimals] = useState(false);
    const [errorAnimals, setErrorAnimals] = useState(null);

    // Recorded years
    const [years, setYears] = useState([]);
    // Selected years (dropdown)
    const [selectedYear, setSelectedYear] = useState('');
    // Endangered species based on the selected year
    const [endangeredAnimals, setEndangeredAnimals] = useState([]);
    // Selected animal (chosen marker)
    const [selectedAnimal, setSelectedAnimal] = useState(null);

    // Fetches the years that the data was recorded in
    useEffect(() => {
        setLoadingAnimals(true);
        setErrorAnimals(null);


        fetch('/api/endangered_animal/logYear')
        .then((res) => {
            if(!res.ok){
                throw new Error('Response is not okay');
            }
            return res.json();
        })
        .then((data) => {
            setYears(data);
            // setEndangeredAnimals(data);
            setLoadingAnimals(false);
        })
        .catch((err) => {
            console.error('Error fetching recorded years:', err)
            setErrorAnimals(err.message);
            setLoadingAnimals(false);
        })
    }, []);

    // Fetches the animals that were observed during the selected year
    useEffect(() => {
        if (!selectedYear){
            setEndangeredAnimals([]);
            return;
        }

        setLoadingAnimals(true);
        setErrorAnimals(null);


        fetch(`/api/endangered_animal/year/${selectedYear}`)
        .then((res) => {
            if(!res.ok){
                throw new Error('Response is not okay');
            }
            return res.json();
        })
        .then((data) => {
            setEndangeredAnimals(data);
             setLoadingAnimals(false);
        })
        .catch((err) => {
            console.error('Error fetching animals for recorded years:', err);
            setErrorAnimals(err.message);
            setLoadingAnimals(false);
        });
    }, [selectedYear])

    return(
        <div className='drop_down_menu'>
            <form>
                <RecordYearsDropDown
                    years={years}
                    selectedYear={selectedYear}
                    onChange={setSelectedYear}
                />
            </form>

            {/* This is the loading/error msg */}
            {loadingAnimals && <p>Loading animals...</p>}
            {errorAnimals && <p>Error: {errorAnimals}</p>}
            {!loadingAnimals && !errorAnimals && endangeredAnimals.length === 0 && <p>No data for this year.</p>}
                        

            {!loadingAnimals && !errorAnimals && endangeredAnimals.length > 0 && (

                <GlobeComponent
                    endangeredAnimals={endangeredAnimals}
                    setSelectedAnimal={setSelectedAnimal}
                />

            )}
            <TrendChart chosenAnimal={selectedAnimal}/>
        </div>
        
    )
}