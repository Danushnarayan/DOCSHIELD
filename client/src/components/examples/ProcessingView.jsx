import ProcessingView from '../ProcessingView';

export default function ProcessingViewExample() {
  return (
    <div className="p-6">
      <ProcessingView onComplete={() => console.log('Processing complete')} />
    </div>
  );
}
