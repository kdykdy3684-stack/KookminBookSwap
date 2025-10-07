import AdForm from '../AdForm';

export default function AdFormExample() {
  return (
    <div className="max-w-md mx-auto p-6">
      <AdForm onSubmit={(data) => console.log('Ad form submitted:', data)} />
    </div>
  );
}
