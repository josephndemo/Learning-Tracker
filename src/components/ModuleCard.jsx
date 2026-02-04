import Lesson from "./Lesson";

function ModuleCard({ week, topic, lessons }) {
  return (
    <div className="module">
      <h3>{week}: {topic}</h3>
      <p>Number of lessons: {lessons.length}</p>

      {lessons.map((lessonTitle, index) => (
        <Lesson key={index} title={lessonTitle} />
      ))}
    </div>
  );
}

export default ModuleCard;
