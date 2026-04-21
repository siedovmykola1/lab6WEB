import './App.css'

//  (Завдання 1в)
function Welcome(props) {
  return <h1>Привіт, {props.name}! 👋</h1>;
}

// (Завдання 2б)
function RecipeList(props) {
  return (
    <div className="recipe-box">
      <h3>{props.title}</h3>
      <ul>
        {props.steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  // (Завдання 1г)
  const myName = "Микола"; 
  
  const mashRecipe = [
    "Почистити та нарізати картоплю кубиками",
    "Варити у підсоленій воді 20 хвилин",
    "Злити воду, додати вершкове масло та тепле молоко",
    "Розім'яти до стану пюре"
  ];

  return (
    <div className="App">
      {/*  Завдання 1б та 1в */}
      <Welcome name={myName} />
      <p>Лабораторна робота №6: Основи React.js</p>

      <hr />

      {/* Завдання 2а та 2б */}
      <RecipeList title="Рецепт Картопляного пюре 🥔" steps={mashRecipe} />
    </div>
  )
}

export default App