import { useParams } from 'react-router';

function EmployeeDetailsPage() {
  // useParams reads the ":id" part of the URL, for example "5" in "/employees/5"
  const { id } = useParams();

  return (
    <section>
      <h1 className="text-2xl font-bold">Employee details</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Details will appear here for employee #{id}.
      </p>
    </section>
  );
}

export default EmployeeDetailsPage;
