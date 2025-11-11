import { useState, useEffect } from 'react';

function RecordYearsDropDown({years, selectedYear, onChange}){
    return(
        <div id="years">
            {'Select a log year: '}
            <select value={selectedYear} onChange={(e) => onChange(e.target.value)}>
                <option value="">XXXX</option>
                {years.map((year, index) => 
                    <option key={index} value={year}>
                        {year}
                    </option>
                )}
            </select>
        </div>
    )
}

export function EndangeredAnimalsLocation(){
    const [years, setYears] = useState([]);
    const [selectedYear, setSelectedYear] = ('');
    const [endangeredAnimals, setEndangeredAnimals] = ([]);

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

    return(
        <div className='drop_down_menu'>
            <form>
                <RecordYearsDropDown
                    years={years}
                    selectedYear={selectedYear}
                    onChange={setSelectedYear}
                />
            </form>
        </div>
    )
}