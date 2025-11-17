import ButtonComponent from "./components/ButtonComponent";
import ImageComponent from "./components/ImageComponent";

function App() {
  return (
    <div>
      <section>
      <ButtonComponent text="Cliccami!" />
</section>

      <ImageComponent 
        src="https://placebear.com/200/300"
        alt="Immagine orso"
      />
    </div>
  );
}

export default App;
