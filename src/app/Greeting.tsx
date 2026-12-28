// Les props sont décrites dans une interface pour que TypeScript vérifie les données reçues.
interface GreetingProps {
  name: string;
}

// Une constante et une interface sont utilisées à la place d'un objet props non typé.
export default function Greeting({ name }: GreetingProps) {
  return <div>Bonjour, {name} !</div>;
}
