// take data and then display it

export default function ClientDisplay({ data }) {
  // if no data given
    if (!data) {
    return <p>No data provided</p>;
  }

  // in case we fetched 0 data
  if (data.length === 0) {
    return <p>No data available</p>;
  }

  const ArrayData = data 
    // check if array
    ? Array.isArray(data)
      ? data
      : [data] 
    
    // if empty
    : [];

  return (
    <div>
      <h2>Display Stub Client</h2>
      <ul>
        {data.map((object, index) => (
          <li key={index}>
            {/* this is universal for now */}
            {JSON.stringify(object)}
          </li>
        ))}
      </ul>
    </div>
  );
}