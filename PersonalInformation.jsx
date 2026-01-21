import './App.css'
import './tailwind.css'


export default function app(){
    return (
        <div className="container">
            <div className="card">
                <Personal/>
                <Education/>
            </div>
            <div className="card">
                <personal/>
                <Education/>
            </div>
        </div>

    );
}

function PersonalInformation(){
    return(
        <div className="PersonalInformation">
            <p><strong>FirstName:</strong>Ryzjy me</p>
            <p><strong>MiddleName:</strong>Suarez</p>
            <p><strong>LastName:</strong>Samillano</p>
            <p><strong>Address:</strong>Brgy.9 Mamburao Occidental Mindoro</p>
            <p><strong>Birthdate:</strong>May 08, 2002</p>
        </div>

        
    );
}

function Education(){
    return (
        <div>
        <h3 className="title"> EducationalBackground</h3>
         <div classname="edu-item">
            <span classname="icon"></span>
            <div>
                <p classname="level">Elementary</p>
                <p classname="School">San miguel Elementary School</p>
                <p classname="year">2007-2012</p>
            </div>
         </div>
         <div classname="edu-item">
            <p classname="level">Junior High school</p>
            <p classname="school">OMNHS</p>
            <p classname="year">2013-2016</p>
            
         </div>
         <div classname="edu-item">
            <p classname="level">Senior High school</p>
            <p classname="school">OMNHS</p>
            <p classname="year">2017-2019</p>

            </div>
            <div classname="edu-item">
            <p classname="level">college</p>
            <p classname="school">OMSC</p>
            <p classname="year">2023</p>
            </div>
        </div>
    );
}
