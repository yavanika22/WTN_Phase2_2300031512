import { useEffect } from "react";

function withLogger(Wrapped) {
  return function Logged(props) {
    useEffect(() => {
      console.log(`${Wrapped.name} mounted`);
      return () => console.log(`${Wrapped.name} unmounted`);
    }, []);

    return <Wrapped {...props} />;
  };
}

export default withLogger;