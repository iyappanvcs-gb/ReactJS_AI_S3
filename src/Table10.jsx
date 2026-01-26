import React from 'react'

function Table10() {
  return (
    <>
    <div>
        Table of Numbers 1 to 10 with their Values Multiplied by 10
    </div>
    <div></div>
    <table border="1" style={{ marginTop: '20px', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={{ padding: '8px' }}>Number</th>
          <th style={{ padding: '8px' }}>Value</th>
        </tr>
      </thead>
      <tbody>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
          <tr key={num}>
            <td style={{ padding: '8px', textAlign: 'center' }}>{num}</td>
            <td style={{ padding: '8px', textAlign: 'center' }}>{num * 10}</td>
          </tr>
        ))}
      </tbody>
    </table>
    </>
  )
}

export default Table10