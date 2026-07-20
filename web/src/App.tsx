import { useEffect } from 'react';

export function App() {
  useEffect(() => {
    fetch('/api/inventory/sessions')
      .then((response) => response.json())
      .then((data) => console.log('sessions', data))
      .catch((error) => console.error('falha ao carregar sessões', error));
  }, []);

  return <div>zops-mini</div>;
}
