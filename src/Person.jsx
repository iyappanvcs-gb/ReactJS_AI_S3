import App from "./App";

function Person(  a  ) 
{
//const Person = ({ name, age, profession }) => {
  return (
    
    
  <>
 <div>  
      <p>Name: {a.name}</p>
      <p>Age: {a.age}</p>
      <p>Profession: {a.profession}</p>
  </div> 
    
  </>
   /*  <article className='peron-card'>
    <header className='person-card-header'>
       <p className="person-card_holder">{profession}</p>
       <h2>{name}</h2>
       </header> 
       <p className="person-card_slot"  >
        <span className="person-card_label">Age:</span> 
        <strong>{age}</strong>
       </p>
    
    </article> */
  );
};

/* Person.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  profession: PropTypes.string.isRequired,
}; */

export default Person;