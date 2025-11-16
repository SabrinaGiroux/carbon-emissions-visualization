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

export default RecordYearsDropDown;