import './App.css'
import './tailwind.css'

import PersonalInformation from ' ./>PersonalInformation'
import EducationalBackground from './EducationalBackground'




function App() {
    return(
        <div>
            <PersonalInformation
            firstName="Ryzjy mae"
            middleName="Suarez"
            lastName="Samillano"
            address="mamburao"
            birthdate="May 08, 2002"
            />

            <EducationalBackground
             elementary="San miguel elementary school"
             elementaryYear="2007-2012"
             junoirHigh="OMNHS"
             juniorHighYear="2013-2016"
             seniorHigh="OMNHS"
             seniorHighYear="2017-1019"
             college="OMSC"
             collegeYear="2023"
            />
            
        </div>
    )
}

 export default App