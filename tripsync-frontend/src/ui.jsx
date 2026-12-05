import { useState } from 'react';
export const useForm = (init) => {
  const [v, s] = useState(init);
  return [v, (e) => s({ ...v, [e.target.name]: e.target.value }), s];
};
export const Err = ({ e }) => (e ? <p className="err">{e}</p> : null);
