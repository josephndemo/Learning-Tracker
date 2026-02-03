import { syllabus } from "/src/data/syllabus";
function ModuleCard(week, topic, lessons){
return(
<div className="module">
    <ul>
        <li>Week name:{week}</li>
        <li>Topic title:{topic}</li>
        <li>Number of lessons:{lessons}</li>
    </ul>
</div>
);
}

export default ModuleCard;

// /Users/joseph/Moringa/reacttailwind/reactcss/src/data/syllabus.js