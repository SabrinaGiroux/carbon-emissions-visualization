import React, { useState, useEffect, lazy, Suspense } from 'react';
const GlobeComponent = lazy(() => import('./GlobeComponent'));
import TrendChart from './TrendChart';
import RecordYearsDropDown from './RecordYearsDropDown';
import Loading from './Loading.jsx';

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
                throw new Error(`Failed to fetch years: ${res.status} ${res.statusText}`);
            }
            return res.json();
        })
        .then((data) => {
            setYears(data);
            // setEndangeredAnimals(data);
            setLoadingAnimals(false);
        })
        .catch((err) => {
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
        setSelectedAnimal(null);
        setErrorAnimals(null);

        fetch(`/api/endangered_animal/year/${year}`)
        .then((res) => {
            if(!res.ok){
                // https://developer.mozilla.org/en-US/docs/Web/API/Response
                throw new Error(`Failed to fetch animals for recorded year: 
                    ${res.status} ${res.statusText}`);
            }
            return res.json();
        })
        .then((data) => {
            setEndangeredAnimals(data);
             setLoadingAnimals(false);
        })
        .catch((err) => {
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
            {loadingAnimals && <p>Loading animals</p>}
            {errorAnimals && <p>Error: {errorAnimals}</p>}
            {!loadingAnimals && !errorAnimals && endangeredAnimals.length === 0 && <p>No data recorded.</p>}
            
            {!loadingAnimals && !errorAnimals && endangeredAnimals.length > 0 && (
                <Suspense fallback={<Loading/>}>
                    <GlobeComponent
                    endangeredAnimals={endangeredAnimals}
                    setSelectedAnimal={setSelectedAnimal}
                    />
                </Suspense> 
            )}


            <div id="trend">

                { selectedAnimal && <div id="trend-info">
                
                        <p>The chart explores whether emissions might have a noticeable impact on wildlife.
                        However, several factors may affect how accurate the results are:</p>
                            <p><b>Lack of observations:</b> The wildlife data is based on human reports. 
                            When only a small number of observations are recorded, 
                            it becomes difficult to identify any meaningful relationship between emissions and wildlife activity</p>
                            <p><b>Geographical gaps</b> Some countries report fewer wildlife observations than others. 
                            These gaps makes it challenging to compare regions and can leave large portions of the emissions data unused</p>
                </div>}
                 <TrendChart chosenAnimal={selectedAnimal}/>
            </div>
        </div>
        
    )
}