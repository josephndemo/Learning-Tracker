
import Header from './components/Header';
import ModuleCard from './components/ModuleCard';
import Lesson from './components/Lesson';
import { syllabus } from './data/syllabus';

function App() {
  return(
    <>
    <Header />
  
  {syllabus.map((item,index) => (
          <ModuleCard 
          key={0}
          week={item.week}
          topic={item.topic}
          lessons={item.lessons}/>))}

    </>
  )
}


export default App
