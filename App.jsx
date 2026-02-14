const courseTitle="Web Development";
function App() {;
    const studentName= "Ines";
    const student={
        name:"Youssef",
        age:21,
        track:"what"
    };

function sayHello(){
    return `Hello ${studentName}, it's nice to see you again in the ${courseTitle} class!`
}
   return(
    <div>
        <h1>This is a react app.</h1>
        <p>I am called {studentName}</p>
        <p>I am doing the {courseTitle} assignment.</p>
        <p>{studentName} doesn't like {courseTitle}!</p>

        <label htmlFor="nationalityInput">Please enter your nationality : </label>
        <input type="text" id="nationalityInput"/>

        <p>Second student properties:</p>
        <p>name: {student.name}</p>
        <p>age: {student.age}</p>
        <p>track: {student.track}</p>
        <p>{sayHello()}</p>





    </div>
   ) ;
}
export default App;

//i understand the difference between html and jsx
//i am still confused because of the difference between jsx functions and js functions
//the mistake that i made is that i forgot to use the brackets when calling the variable but i fixed it