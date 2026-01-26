//import './App.css'
import Person from './Person'
import Counter from './Counter';

const people = [
  { name: "Alice", age: 30, profession: "Engineer" },
  { name: "Bob", age: 25, profession: "Designer" },
  { name: "Charlie", age: 35, profession: "Teacher" },
];

function App() {

  return (  
    <div style={{ textAlign: 'left' }}>
      <h1>Person List</h1>
      {people.map((p) => (
        <Person {...p}/>// passing as props: name, age, profession
      ))}        
      
      <Counter />
      
    {/* <div style={{ fontWeight: 'bold' , textAlign: 'left', border: '2px solid black', padding: '10px', marginBottom: '20px' }}>    
      Hello world!   
    </div>
    <div>
      {people.map((person, index) => (
        <Person 
          key={index} 
          name={person.name} 
          age={person.age} 
          profession={person.profession} 
        />
      ))}
    </div> 
   
    <div>
      {people.map((person) => (
        <Person key={person.name} {...person} />
      ))}
    </div>
    <div>
      <Person name="David" age={28} profession="PM" />
      <Person name="Eva" age={32} profession="Developer" />
      <Person name="Frank" age={29} profession="Designer" />
    </div> */}
    
    </div>
    );
}

export default App
