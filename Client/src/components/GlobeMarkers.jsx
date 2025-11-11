import { useState, useEffect } from 'react';
import GlobeComponent from './GlobeComponent';

function RecordYearsDropDown({years, selectedYear, onChange}){
    return(
        <div id="years">
            {'Select a recorded year: '}
            <select value={selectedYear} onChange={(e) => onChange(e.target.value)}>
                <option value="">--Select Year--</option>
                {years.map((year, index) => 
                    <option key={index} value={year}>
                        {year}
                    </option>
                )}
            </select>
        </div>
    );
}

export function EndangeredAnimalsLocation(){
    const [years, setYears] = useState([]);
    const [selectedYear, setSelectedYear] = useState('');
    const [endangeredAnimals, setEndangeredAnimals] = useState([]);

    useEffect(() => {
        fetch('/api/endangered_animal/logYear')
        .then((res) => {
            if(!res.ok){
                throw new Error('Response is not okay');
            }
            return res.json();
        })
        .then((data) => {
            setYears(data);
        })
        .catch((err) => console.error('Error fetching recorded years:', err))
    }, []);

    useEffect(() => {
        if (!selectedYear){
            return;
        }

        fetch(`/api/endangered_animal/year/${selectedYear}`)
        .then((res) => {
            if(!res.ok){
                throw new Error('Response is not okay');
            }
            return res.json();
        })
        .then((data) => {
            setEndangeredAnimals(data);
        })
        .catch((err) => console.error('Error fetching animals for recorded years:', err))
    })

    return(
        <div className='drop_down_menu'>
            <form>
                <RecordYearsDropDown
                    years={years}
                    selectedYear={selectedYear}
                    onChange={setSelectedYear}
                />
            </form>
            <GlobeComponent
                endangeredAnimals={endangeredAnimals}
            />
        </div>
    )
}