// Objet employee -> 3 key {name, email, picture}
interface EmployeeCardProps {
  employee: {
    name: {
      first: string;
      last: string;
    };
    email: string;
    picture: {
      medium: string;
    };
  };
}
 
function EmployeeCard({ employee }: EmployeeCardProps) {
    const { name, email, picture } = employee;

    return (
        <figure className='DisplayEmployee'>
        <img src={picture.medium} alt={name.first} />
        <figcaption>
            <strong>{name.first} {employee.name.last}</strong>
            {email}
        </figcaption>
        </figure>
    );
}

export default EmployeeCard;