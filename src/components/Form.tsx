import { useRef } from "react";
import type { FormEvent } from "react";
import { useForm } from "react-hook-form";
import{z} from 'zod'

z.object({
  name:z.string()
})

const Form = () => {
  const form=useForm;
  console.log(form);
  const nameRef = useRef<HTMLInputElement>(null);
  const ageRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const name = nameRef.current?.value;
    const age = ageRef.current?.value;

    console.log({
      name: name,
      age: Number(age),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">
          Name
        </label>
        <input ref={nameRef} id="name" type="text" className="form-control" />
      </div>

      <div className="mb-3">
        <label htmlFor="age" className="form-label">
          Age
        </label>
        <input ref={ageRef} id="age" type="number" className="form-control" />
      </div>

      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  );
};

export default Form;
