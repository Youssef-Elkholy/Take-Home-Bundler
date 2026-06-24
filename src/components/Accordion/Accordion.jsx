import AccordionItem from "./AccordionItem/AccordionItem";

export default function Accordion({ categories }) {
  return (
    <div className="accordion">
      {categories.map((category) => (
        <AccordionItem key={category.slug} category={category} />
      ))}
    </div>
  );
}
