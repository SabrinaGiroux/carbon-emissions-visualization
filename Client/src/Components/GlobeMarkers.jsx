import { useState, useEffect } from 'react';
import GlobeComponent from './GlobeComponent';
import TrendChart from './TrendChart';
import RecordYearsDropDown from './RecordYearsDropDown';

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
                throw new Error(`Failed to fetch yaers [Response is not okay]: ${res.status} ${res.statusText}`);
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
    const handleYearChange = (year) => {
        setSelectedYear(year);

        if (!year){
            setEndangeredAnimals([]);
            return;
        }

        setLoadingAnimals(true);
        setErrorAnimals(null);


        fetch(`/api/endangered_animal/year/${year}`)
        .then((res) => {
            if(!res.ok){
                // https://developer.mozilla.org/en-US/docs/Web/API/Response
                throw new Error(`Failed to fetch animals for recorded year [Response is not okay]: 
                    ${res.status} ${res.statusText}`);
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
    };

    return(
        <div className='drop_down_menu'>
            <form>
                <RecordYearsDropDown
                    years={years}
                    selectedYear={selectedYear}
                    onChange={handleYearChange}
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