import SellForm from '../SellForm';

export default function SellFormExample() {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <SellForm onSubmit={(data) => console.log('Form submitted:', data)} />
    </div>
  );
}
