import Header from './components/Header';
import ModuleCard from './components/ModuleCard';
import { syllabus } from './data/syllabus';
import "./App.css";

function App() {
  return (
    <>
      <Header />
      
      {syllabus.map((item) => (
        <ModuleCard 
          key={item.id} 
          week={item.week}
          topic={item.topic}
          lessons={item.lessons}
        />
      ))}
    </>
  );
}

export default App;